import pool from "../config/db.js";
import { initDb } from "../config/initdb.js";
import { createAlert, findAllAlerts } from "../models/alertModel.js";
import { findByEmail } from "../models/userModel.js";

const SAMPLE_ALERTS = [
  {
    title: "Flash Flood Warning — Bagmati & Bishnumati Corridors",
    description:
      "Sustained monsoon rainfall has raised river levels near Balkhu, Teku, and Shankhamul above the warning threshold. Low-lying settlements should prepare for immediate evacuation.",
    category: "flood",
    severity: "critical",
    location: "Kathmandu & Lalitpur",
    instructions:
      "Move valuables and livestock to higher floors. Avoid crossing flooded bridges or underpasses. Follow municipal loudspeaker announcements.",
    status: "active",
  },
  {
    title: "Landslide Advisory — Arniko & Prithvi Highway Corridors",
    description:
      "Soil saturation along steep slopes between Dhulikhel and Kodari poses a high risk of rockfalls and mudslides overnight.",
    category: "landslide",
    severity: "high",
    location: "Kavrepalanchok & Sindhupalchok",
    instructions:
      "Suspend non-essential night travel along hillside highways. Watch for cracks in retaining walls or sudden muddy stream flow.",
    status: "active",
  },
  {
    title: "Magnitude 4.8 Aftershock — Minor Tremor Recorded",
    description:
      "A shallow tremor was recorded 14 km northeast of Kathmandu Valley. No structural damage reported so far; emergency teams are inspecting critical bridges.",
    category: "earthquake",
    severity: "moderate",
    location: "Bhaktapur & Kathmandu",
    instructions:
      "Keep emergency go-bags accessible, secure heavy shelves, and review Drop, Cover, and Hold On procedures with your household.",
    status: "monitoring",
  },
  {
    title: "Dry-Season Wildfire Containment Notice",
    description:
      "Community forest fire near Shivapuri buffer zone has been contained by local responders and Nepal Army fire crews.",
    category: "fire",
    severity: "low",
    location: "Budhanilkantha, Kathmandu",
    instructions:
      "Avoid open burning and report any new smoke plumes immediately to Fire Control (101).",
    status: "resolved",
  },
];

async function seedAlerts() {
  await initDb();
  const existing = await findAllAlerts();
  if (existing.length > 0) {
    console.log(`Alerts table already has ${existing.length} records. Skipping.`);
    return;
  }

  const admin = await findByEmail("admin@disasteralert.com");
  const createdBy = admin ? admin.id : null;

  for (const alert of SAMPLE_ALERTS) {
    await createAlert({ ...alert, createdBy });
  }

  console.log(`Seeded ${SAMPLE_ALERTS.length} sample disaster alerts.`);
}

try {
  await seedAlerts();
} finally {
  await pool.end();
}
