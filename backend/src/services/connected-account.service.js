
const { pool } = require("../config/db.config");

async function saveConnectedAccount(
  userId,
  provider,
  encryptedToken,
  googleEmail = null
) {
  const query = `
    INSERT INTO connected_accounts (
      user_id,
      provider,
      refresh_token_encrypted,
      google_email,
      updated_at
    )
    VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
    ON CONFLICT (user_id, provider)
    DO UPDATE SET
      refresh_token_encrypted = EXCLUDED.refresh_token_encrypted,
      google_email = EXCLUDED.google_email,
      updated_at = CURRENT_TIMESTAMP
    RETURNING id;
  `;

  const result = await pool.query(query, [
    userId,
    provider,
    encryptedToken,
    googleEmail,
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

async function getConnectedAccountStatus(userId, provider) {
  const query = `
    SELECT id, provider, google_email, created_at, updated_at
    FROM connected_accounts
    WHERE user_id = $1 AND provider = $2;
  `;

  const result = await pool.query(query, [userId, provider]);

  return result.rows[0] || null;
}

async function disconnectAccount(userId, provider) {
  const query = `
    DELETE FROM connected_accounts
    WHERE user_id = $1 AND provider = $2
    RETURNING id;
  `;

  const result = await pool.query(query, [userId, provider]);

  return result.rows[0] || null;
}

module.exports = {
  saveConnectedAccount,
  getConnectedAccount,
  getConnectedAccountStatus,
  disconnectAccount,
};
