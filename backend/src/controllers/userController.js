import { AppError } from "../utils/AppError.js";
import {
  findById,
  listUsers,
  updateUserRole,
  updateUserStatus,
} from "../models/userModel.js";

function parseUserId(rawId) {
  const id = Number.parseInt(rawId, 10);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid user ID", 400);
  }
  return id;
}

export async function getAllUsers(req, res) {
  const users = await listUsers();
  res.json({ count: users.length, users });
}

export async function changeUserRole(req, res) {
  const id = parseUserId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("You cannot change your own role", 400);
  }

  const existing = await findById(id);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const user = await updateUserRole(id, req.body.role);
  res.json({ message: "User role updated", user });
}

export async function changeUserStatus(req, res) {
  const id = parseUserId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("You cannot suspend your own account", 400);
  }

  const existing = await findById(id);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const user = await updateUserStatus(id, req.body.status);
  res.json({ message: "User status updated", user });
}
