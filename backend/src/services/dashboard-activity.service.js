
const { pool } = require("../config/db.config");

async function getRecentActivity(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT *
    FROM (
      SELECT
        'EMAIL_SENT' AS activity_type,
        draft_id,
        recipient AS description,
        created_at
      FROM email_send_logs
      WHERE user_id = $1
      AND status = 'SENT'

      UNION ALL

      SELECT
        approval_status AS activity_type,
        draft_id,
        rejection_reason AS description,
        created_at
      FROM email_approval_logs
      WHERE user_id = $1
    ) AS activities

    ORDER BY created_at DESC
    LIMIT 10;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}

module.exports = { getRecentActivity };
