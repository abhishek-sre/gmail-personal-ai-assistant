
const {pool} = require("../config/db.config");

async function saveConnectedAccount(userId, provider, encryptedToken) {
  const query = `
    INSERT INTO connected_accounts (
      user_id,
      provider,
      refresh_token_encrypted,
      updated_at
    )
    VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
    ON CONFLICT (user_id, provider)
    DO UPDATE SET
      refresh_token_encrypted = EXCLUDED.refresh_token_encrypted,
      updated_at = CURRENT_TIMESTAMP
    RETURNING id;
  `;

  const result = await pool.query(query, [
    userId,
    provider,
    encryptedToken,
  ]);

  return result.rows[0];
}

async function getConnectedAccount(userId, provider) {
  const query = `
    SELECT refresh_token_encrypted
    FROM connected_accounts
    WHERE user_id = $1 AND provider = $2;
  `;

  const result = await pool.query(query, [userId, provider]);

  return result.rows[0] || null;
}

module.exports = {
  saveConnectedAccount,
  getConnectedAccount,
};
