
const { pool } = require("../config/db.config");
const bcrypt = require("bcryptjs");

async function findUserByEmail(email) {
  const query = `
    SELECT id, name, email, password_hash, is_active
    FROM users
    WHERE email = $1;
  `;

  const result = await pool.query(query, [email]);

  return result.rows[0] || null;
}

async function createUser({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, 12);

  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, is_active, created_at;
  `;

  const values = [name, email, passwordHash];

  const result = await pool.query(query, values);

  return result.rows[0];
}

async function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

async function findUserById(userId) {
  const query = `
    SELECT id, name, email, is_active, created_at
    FROM users
    WHERE id = $1;
  `;

  const result = await pool.query(query, [userId]);

  return result.rows[0] || null;
}



module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  verifyPassword,
};