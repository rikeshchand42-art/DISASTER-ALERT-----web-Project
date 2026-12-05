import pool from "../config/db.js";

async function resetUsers() {
  await pool.query("DROP TABLE IF EXISTS users");
  console.log("Dropped users table.");
}

try {
  await resetUsers();
} finally {
  await pool.end();
}
