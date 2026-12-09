import pool from "../config/db.js";

async function showUsers() {
  const result = await pool.query(
    "SELECT id, name, email, phone, location, role, status, accepted_terms, terms_accepted_at, created_at FROM users ORDER BY id"
  );
  console.table(result.rows);
}

try {
  await showUsers();
} finally {
  await pool.end();
}
