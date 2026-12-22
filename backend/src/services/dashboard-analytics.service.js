
const { pool } = require("../config/db.config");

async function getDashboardAnalytics(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT
      (SELECT COUNT(*)
       FROM email_classifications
       WHERE user_id = $1) AS total_emails,

      (SELECT COUNT(*)
       FROM email_drafts
       WHERE user_id = $1) AS total_drafts,

      (SELECT COUNT(*)
       FROM email_drafts
       WHERE user_id = $1
       AND status = 'PENDING'
       AND approval_status = 'PENDING') AS pending_approvals,

      (SELECT COUNT(*)
       FROM email_approval_logs
       WHERE user_id = $1
       AND approval_status = 'APPROVED') AS approved_drafts,

      (SELECT COUNT(*)
       FROM email_approval_logs
       WHERE user_id = $1
       AND approval_status = 'REJECTED') AS rejected_drafts,

      (SELECT COUNT(*)
       FROM email_send_logs
       WHERE user_id = $1
       AND status = 'SENT') AS emails_sent;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows[0];
}


async function getEmailCategoryBreakdown(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT
      category,
      COUNT(*) AS total
    FROM email_classifications
    WHERE user_id = $1
    GROUP BY category
    ORDER BY total DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}


async function getEmailPriorityBreakdown(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT
      priority,
      COUNT(*) AS total
    FROM email_classifications
    WHERE user_id = $1
    GROUP BY priority
    ORDER BY
      CASE priority
        WHEN 'HIGH' THEN 1
        WHEN 'MEDIUM' THEN 2
        WHEN 'LOW' THEN 3
      END;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}


async function getEmailActivityByDate(userId) {
  if (!userId) {
    throw new Error("User ID is required");
  }

  const query = `
    SELECT
      DATE(created_at) AS activity_date,
      COUNT(*) AS total_emails
    FROM email_classifications
    WHERE user_id = $1
    AND created_at >= CURRENT_DATE - INTERVAL '6 days'
    GROUP BY DATE(created_at)
    ORDER BY activity_date ASC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}


module.exports = {
  getDashboardAnalytics,
  getEmailCategoryBreakdown,
  getEmailPriorityBreakdown,
  getEmailActivityByDate,
};
