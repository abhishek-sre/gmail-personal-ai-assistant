
const express = require("express");

const {
  createEmailDraft,
  fetchEmailDrafts,
  editEmailDraft,
  sendEmailDraft,
  getEmailSendHistoryController,
  updateDraftApproval,
  fetchApprovalHistory,
} = require("../controllers/email-draft.controller");

const { authenticateUser } = require("../middleware/auth.middleware");

const router = express.Router();

// Protect all email draft routes
router.use(authenticateUser);

router.post("/", createEmailDraft);
router.get("/", fetchEmailDrafts);
router.get("/send-history", getEmailSendHistoryController);
router.get("/approval-history", fetchApprovalHistory);
router.put("/:id", editEmailDraft);
router.post("/:id/send", sendEmailDraft);
router.patch("/:id/approval", updateDraftApproval);

module.exports = router;
