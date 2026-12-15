import pool from "../config/db.js";

const ALERT_COLUMNS = `
  a.id,
  a.title,
  a.description,
  a.category,
  a.severity,
  a.location,
  a.instructions,
  a.status,
  a.created_by,
  u.name AS author_name,
  u.role AS author_role,
  a.created_at,
  a.updated_at
`;

export async function createAlertsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS disaster_alerts (
      id SERIAL PRIMARY KEY,
      title VARCHAR(160) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(40) NOT NULL
        CHECK (category IN ('earthquake', 'flood', 'landslide', 'fire', 'weather', 'other')),
      severity VARCHAR(20) NOT NULL DEFAULT 'moderate'
        CHECK (severity IN ('low', 'moderate', 'high', 'critical')),
      location VARCHAR(255) NOT NULL,
      instructions TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'monitoring', 'resolved')),
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAllAlerts(filters = {}) {
  const conditions = [];
  const values = [];

  if (filters.severity) {
    values.push(filters.severity);
    conditions.push(`a.severity = $${values.length}`);
  }
  if (filters.category) {
    values.push(filters.category);
    conditions.push(`a.category = $${values.length}`);
  }
  if (filters.status) {
    values.push(filters.status);
    conditions.push(`a.status = $${values.length}`);
  }
  if (filters.location) {
    values.push(`%${filters.location}%`);
    conditions.push(`a.location ILIKE $${values.length}`);
  }
  if (filters.search) {
    values.push(`%${filters.search}%`);
    conditions.push(
      `(a.title ILIKE $${values.length} OR a.description ILIKE $${values.length} OR a.location ILIKE $${values.length})`
    );
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await pool.query(
    `SELECT ${ALERT_COLUMNS}
     FROM disaster_alerts a
     LEFT JOIN users u ON u.id = a.created_by
     ${whereClause}
     ORDER BY
       CASE a.status WHEN 'active' THEN 0 WHEN 'monitoring' THEN 1 ELSE 2 END,
       CASE a.severity WHEN 'critical' THEN 0 WHEN 'high' THEN 1 WHEN 'moderate' THEN 2 ELSE 3 END,
       a.created_at DESC`,
    values
  );

  return result.rows;
}

export async function findAlertById(id) {
  const result = await pool.query(
    `SELECT ${ALERT_COLUMNS}
     FROM disaster_alerts a
     LEFT JOIN users u ON u.id = a.created_by
     WHERE a.id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createAlert({
  title,
  description,
  category,
  severity = "moderate",
  location,
  instructions = null,
  status = "active",
  createdBy = null,
}) {
  const inserted = await pool.query(
    `INSERT INTO disaster_alerts
      (title, description, category, severity, location, instructions, status, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [title, description, category, severity, location, instructions, status, createdBy]
  );
  return findAlertById(inserted.rows[0].id);
}

export async function updateAlert(
  id,
  { title, description, category, severity, location, instructions, status }
) {
  const updated = await pool.query(
    `UPDATE disaster_alerts
     SET title = COALESCE($1, title),
         description = COALESCE($2, description),
         category = COALESCE($3, category),
         severity = COALESCE($4, severity),
         location = COALESCE($5, location),
         instructions = COALESCE($6, instructions),
         status = COALESCE($7, status),
         updated_at = NOW()
     WHERE id = $8
     RETURNING id`,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      severity ?? null,
      location ?? null,
      instructions ?? null,
      status ?? null,
      id,
    ]
  );

  if (updated.rowCount === 0) return null;
  return findAlertById(id);
}

export async function deleteAlert(id) {
  const result = await pool.query(
    "DELETE FROM disaster_alerts WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rowCount > 0;
}

export async function getAlertStats() {
  const result = await pool.query(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'active')::int AS active,
      COUNT(*) FILTER (WHERE severity = 'critical' AND status != 'resolved')::int AS critical,
      COUNT(*) FILTER (WHERE status = 'resolved')::int AS resolved
    FROM disaster_alerts
  `);
  return result.rows[0];
}
