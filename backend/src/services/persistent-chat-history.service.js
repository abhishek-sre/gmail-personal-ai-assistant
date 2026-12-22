const { pool } = require("../config/db.config");

// Save message
async function addMessage(userId, sessionId, message) {
  const query = `
    INSERT INTO chat_messages
      (user_id, session_id, role, content)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const values = [
    userId,
    sessionId,
    message.role,
    message.content,
  ];

  const result = await pool.query(query, values);

  return result.rows[0];
}

// Fetch chat history
async function getChatHistory(userId, sessionId) {
  const query = `
    SELECT id, user_id, session_id, role, content, created_at
    FROM chat_messages
    WHERE user_id = $1 AND session_id = $2
    ORDER BY created_at ASC, id ASC
  `;

  const result = await pool.query(query, [
    userId,
    sessionId,
  ]);

  return result.rows;
}

module.exports = {
  addMessage,
  getChatHistory,
};