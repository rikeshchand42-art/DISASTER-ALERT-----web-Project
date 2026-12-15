import { AppError } from "../utils/AppError.js";
import {
  createAlert,
  deleteAlert,
  findAllAlerts,
  findAlertById,
  getAlertStats,
  updateAlert,
} from "../models/alertModel.js";

function parseAlertId(rawId) {
  const id = Number.parseInt(rawId, 10);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid alert ID", 400);
  }
  return id;
}

export async function getAlerts(req, res) {
  const { severity, category, status, location, search } = req.query;
  const [alerts, stats] = await Promise.all([
    findAllAlerts({ severity, category, status, location, search }),
    getAlertStats(),
  ]);

  res.json({
    count: alerts.length,
    stats,
    alerts,
  });
}

export async function getAlertById(req, res) {
  const id = parseAlertId(req.params.id);
  const alert = await findAlertById(id);
  if (!alert) {
    throw new AppError("Disaster alert not found", 404);
  }
  res.json({ alert });
}

export async function createAlertHandler(req, res) {
  const { title, description, category, severity, location, instructions, status } =
    req.body;

  const alert = await createAlert({
    title: title.trim(),
    description: description.trim(),
    category,
    severity: severity || "moderate",
    location: location.trim(),
    instructions: instructions?.trim() || null,
    status: status || "active",
    createdBy: req.user.id,
  });

  res.status(201).json({
    message: "Disaster alert published",
    alert,
  });
}

export async function updateAlertHandler(req, res) {
  const id = parseAlertId(req.params.id);
  const existing = await findAlertById(id);
  if (!existing) {
    throw new AppError("Disaster alert not found", 404);
  }

  const { title, description, category, severity, location, instructions, status } =
    req.body;

  const updated = await updateAlert(id, {
    title: title !== undefined ? title.trim() : undefined,
    description: description !== undefined ? description.trim() : undefined,
    category,
    severity,
    location: location !== undefined ? location.trim() : undefined,
    instructions: instructions !== undefined ? instructions.trim() : undefined,
    status,
  });

  res.json({
    message: "Disaster alert updated",
    alert: updated,
  });
}

export async function deleteAlertHandler(req, res) {
  const id = parseAlertId(req.params.id);
  const deleted = await deleteAlert(id);
  if (!deleted) {
    throw new AppError("Disaster alert not found", 404);
  }
  res.json({ message: "Disaster alert deleted" });
}
