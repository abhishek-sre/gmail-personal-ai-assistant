
const { pool } = require("../config/db.config");

async function saveEmailClassification(userId, emailId, classification) {
  const query = `
    INSERT INTO email_classifications (
      user_id,
      email_id,
      priority,
      category,
      action_required,
      summary
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (user_id, email_id)
    DO UPDATE SET
      priority = EXCLUDED.priority,
      category = EXCLUDED.category,
      action_required = EXCLUDED.action_required,
      summary = EXCLUDED.summary
    RETURNING id;
  `;

  const values = [
    userId,
    emailId,
    classification.priority,
    classification.category,
    classification.actionRequired,
    classification.summary,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}


async function getSavedClassifications(userId) {
  const query = `
    SELECT
      email_id,
      priority,
      category,
      action_required,
      summary,
      created_at
    FROM email_classifications
    WHERE user_id = $1
    ORDER BY created_at DESC;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows;
}


async function getClassifiedEmailIds(userId, emailIds) {
  const query = `
    SELECT email_id
    FROM email_classifications
    WHERE user_id = $1
    AND email_id = ANY($2);
  `;

  const result = await pool.query(query, [userId, emailIds]);

  return result.rows.map((row) => row.email_id);
}

module.exports = {
  saveEmailClassification,
  getSavedClassifications,
  getClassifiedEmailIds,
};
