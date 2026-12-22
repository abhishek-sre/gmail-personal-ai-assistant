
const { pool } = require("../config/db.config");

async function saveEmailDraft(userId, emailId, draft) {
  const query = `
    INSERT INTO email_drafts (
      user_id,
      email_id,
      recipient,
      subject,
      body,
      status
    )
    VALUES ($1, $2, $3, $4, $5, 'PENDING')
    ON CONFLICT (user_id, email_id)
    DO UPDATE SET
      recipient = EXCLUDED.recipient,
      subject = EXCLUDED.subject,
      body = EXCLUDED.body,
      status = 'PENDING',
      updated_at = CURRENT_TIMESTAMP
    RETURNING *;
  `;

  const values = [
    userId,
    emailId,
    draft.recipient,
    draft.subject,
    draft.body,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

async function getEmailDrafts(userId) {
  const query = `
    SELECT *
    FROM email_drafts
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);
  return result.rows;
}

async function updateEmailDraft(userId, draftId, draft) {
  const query = `
    UPDATE email_drafts
    SET
      recipient = $1,
      subject = $2,
      body = $3,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $4
      AND user_id = $5
    RETURNING *;
  `;

  const values = [
    draft.recipient,
    draft.subject,
    draft.body,
    draftId,
    userId,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

async function updateEmailDraftStatus(
  userId,
  draftId,
  expectedStatus,
  newStatus
) {
  const query = `
    UPDATE email_drafts
    SET
      status = $1,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $2
      AND user_id = $3
      AND status = $4
    RETURNING *;
  `;

  const values = [
    newStatus,
    draftId,
    userId,
    expectedStatus,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

async function updateEmailDraftApprovalStatus(
  userId,
  draftId,
  approvalStatus,
  rejectionReason = null
) {
  const query = `
    UPDATE email_drafts
    SET
      approval_status = $1,
      rejection_reason = $2,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $3
      AND user_id = $4
      AND status = 'PENDING'
      AND approval_status = 'PENDING'
    RETURNING *;
  `;

  const values = [
    approvalStatus,
    approvalStatus === "REJECTED" ? rejectionReason : null,
    draftId,
    userId,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

module.exports = {
  saveEmailDraft,
  getEmailDrafts,
  updateEmailDraft,
  updateEmailDraftStatus,
  updateEmailDraftApprovalStatus,
};
