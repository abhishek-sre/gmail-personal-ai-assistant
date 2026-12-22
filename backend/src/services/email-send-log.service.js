
const { pool } = require("../config/db.config");

async function createEmailSendLog({
  userId,
  draftId,
  recipient,
  subject,
  status,
  gmailMessageId = null,
  errorMessage = null,
}) {
  const query = `
    INSERT INTO email_send_logs (
      user_id,
      draft_id,
      recipient,
      subject,
      status,
      gmail_message_id,
      error_message
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;

  const values = [
    userId,
    draftId,
    recipient,
    subject,
    status,
    gmailMessageId,
    errorMessage,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function getEmailSendHistory(userId) {
  const query = `
    SELECT
      id,
      draft_id,
      recipient,
      subject,
      status,
      gmail_message_id,
      error_message,
      created_at
    FROM email_send_logs
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}

module.exports = {
  createEmailSendLog,
  getEmailSendHistory,
};
