
const { pool } = require("../config/db.config");

const {
  createApprovalLog,
  getApprovalHistory,
} = require("../services/email-approval-log.service");

const {
  getLatestEmails,
  sendEmail,
} = require("../services/gmail.service");

const { generateEmailDraft } = require("../services/email-draft.service");

const {
  createEmailSendLog,
  getEmailSendHistory,
} = require("../services/email-send-log.service");

const {
  saveEmailDraft,
  getEmailDrafts,
  updateEmailDraft,
  updateEmailDraftStatus,
  updateEmailDraftApprovalStatus,
} = require("../services/email-draft-db.service");


async function createEmailDraft(req, res, next) {
  try {
    const userId = req.user.id;
    const { emailId } = req.body;

    if (!emailId) {
      return res.status(400).json({
        success: false,
        message: "Email ID is required",
      });
    }

    const emails = await getLatestEmails(userId, 10);

    const selectedEmail = emails.find(
      (email) => email.id === emailId
    );

    if (!selectedEmail) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }

    const draft = await generateEmailDraft(selectedEmail);

    const savedDraft = await saveEmailDraft(
      userId,
      selectedEmail.id,
      draft
    );

    return res.status(200).json({
      success: true,
      message: "Email draft generated successfully",
      data: savedDraft,
    });
  } catch (error) {
    next(error);
  }
}


async function fetchEmailDrafts(req, res, next) {
  try {
    const drafts = await getEmailDrafts(req.user.id);

    return res.status(200).json({
      success: true,
      count: drafts.length,
      data: drafts,
    });
  } catch (error) {
    next(error);
  }
}


async function editEmailDraft(req, res, next) {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { recipient, subject, body } = req.body;

    if (!recipient || !subject || !body) {
      return res.status(400).json({
        success: false,
        message: "Recipient, subject and body are required",
      });
    }

    const updatedDraft = await updateEmailDraft(userId, id, {
      recipient,
      subject,
      body,
    });

    if (!updatedDraft) {
      return res.status(404).json({
        success: false,
        message: "Draft not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Draft updated successfully",
      data: updatedDraft,
    });
  } catch (error) {
    next(error);
  }
}


async function sendEmailDraft(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const drafts = await getEmailDrafts(userId);

    const draftToSend = drafts.find(
      (item) => String(item.id) === String(id)
    );

    if (!draftToSend) {
      return res.status(404).json({
        success: false,
        message: "Draft not found",
      });
    }

    if (draftToSend.approval_status !== "APPROVED") {
      return res.status(403).json({
        success: false,
        message: "Draft must be approved before sending",
      });
    }

    const draft = await updateEmailDraftStatus(
      userId,
      id,
      "PENDING",
      "SENDING"
    );

    if (!draft) {
      return res.status(409).json({
        success: false,
        message: "Draft is already being sent, already sent, or not found.",
      });
    }

    try {
      const result = await sendEmail({
        userId,
        recipient: draft.recipient,
        subject: draft.subject,
        body: draft.body,
      });

      const updatedDraft = await updateEmailDraftStatus(
        userId,
        id,
        "SENDING",
        "SENT"
      );

      await createEmailSendLog({
        userId,
        draftId: id,
        recipient: draft.recipient,
        subject: draft.subject,
        status: "SENT",
        gmailMessageId: result.messageId,
      });

      return res.status(200).json({
        success: true,
        message: "Email sent successfully",
        data: {
          draft: updatedDraft,
          messageId: result.messageId,
        },
      });
    } catch (error) {
      await createEmailSendLog({
        userId,
        draftId: id,
        recipient: draft.recipient,
        subject: draft.subject,
        status: "FAILED",
        errorMessage: error.message,
      });

      await pool.query(
        `UPDATE email_drafts
         SET status = 'PENDING', updated_at = CURRENT_TIMESTAMP
         WHERE id = $1 AND user_id = $2 AND status = 'SENDING'`,
        [id, userId]
      );

      throw error;
    }
  } catch (error) {
    next(error);
  }
}


async function getEmailSendHistoryController(req, res, next) {
  try {
    const history = await getEmailSendHistory(req.user.id);

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    next(error);
  }
}


async function updateDraftApproval(req, res, next) {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { approvalStatus, rejectionReason } = req.body;

    if (!["APPROVED", "REJECTED"].includes(approvalStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid approval status",
      });
    }

    if (
      approvalStatus === "REJECTED" &&
      (!rejectionReason || !rejectionReason.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Rejection reason is required",
      });
    }

    const draft = await updateEmailDraftApprovalStatus(
      userId,
      id,
      approvalStatus,
      rejectionReason
    );

    if (!draft) {
      return res.status(409).json({
        success: false,
        message: "Draft not found or already processed",
      });
    }

    await createApprovalLog({
      draftId: id,
      approvalStatus,
      rejectionReason,
      userId,
    });

    return res.status(200).json({
      success: true,
      message: `Draft ${approvalStatus.toLowerCase()} successfully`,
      data: draft,
    });
  } catch (error) {
    next(error);
  }
}


async function fetchApprovalHistory(req, res, next) {
  try {
    const history = await getApprovalHistory(req.user.id);

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    next(error);
  }
}


module.exports = {
  createEmailDraft,
  fetchEmailDrafts,
  editEmailDraft,
  sendEmailDraft,
  getEmailSendHistoryController,
  updateDraftApproval,
  fetchApprovalHistory,
};
