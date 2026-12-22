
const { pool } = require("../config/db.config");

async function createApprovalLog({
  userId,
  draftId,
  approvalStatus,
  rejectionReason = null,
}) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    INSERT INTO email_approval_logs (
      user_id,
      draft_id,
      approval_status,
      rejection_reason
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [
    userId,
    draftId,
    approvalStatus,
    approvalStatus === "REJECTED" ? rejectionReason : null,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function getApprovalHistory(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT *
    FROM email_approval_logs
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}

module.exports = {
  createApprovalLog,
  getApprovalHistory,
};
