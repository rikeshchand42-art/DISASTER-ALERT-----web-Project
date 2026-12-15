import pool from "../config/db.js";

const PUBLIC_COLUMNS =
  "id, name, email, phone, location, role, status, accepted_terms, terms_accepted_at, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone VARCHAR(20),
      location VARCHAR(255) DEFAULT 'Kathmandu, Nepal',
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'responder', 'user')),
      status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'suspended')),
      accepted_terms BOOLEAN NOT NULL DEFAULT FALSE,
      terms_accepted_at TIMESTAMP,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  // Non-destructive migration for existing Sprint 1/2 tables
  await pool.query(`
    ALTER TABLE users
      ADD COLUMN IF NOT EXISTS accepted_terms BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMP
  `);

  // Ensure role constraint allows 'admin', 'responder', and 'user'
  await pool.query(`
    ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
    ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'responder', 'user'));
  `);
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function findByIdWithPassword(id) {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createUser({
  name,
  email,
  passwordHash,
  phone = null,
  location = "Kathmandu, Nepal",
  role = "user",
  acceptedTerms = true,
}) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, phone, location, role, accepted_terms, terms_accepted_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, CASE WHEN $7 THEN NOW() ELSE NULL END)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, phone, location, role, Boolean(acceptedTerms)]
  );
  return result.rows[0];
}

export async function updateUserProfile(id, { name, phone, location }) {
  const result = await pool.query(
    `UPDATE users
     SET name = COALESCE($1, name),
         phone = COALESCE($2, phone),
         location = COALESCE($3, location)
     WHERE id = $4
     RETURNING ${PUBLIC_COLUMNS}`,
    [name ?? null, phone ?? null, location ?? null, id]
  );
  return result.rows[0];
}

export async function updateUserPassword(id, passwordHash) {
  await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [
    passwordHash,
    id,
  ]);
}

export async function listUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY created_at DESC`
  );
  return result.rows;
}

export async function updateUserRole(id, role) {
  const result = await pool.query(
    `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [role, id]
  );
  return result.rows[0];
}

export async function updateUserStatus(id, status) {
  const result = await pool.query(
    `UPDATE users SET status = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [status, id]
  );
  return result.rows[0];
}
