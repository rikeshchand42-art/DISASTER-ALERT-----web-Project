import test from "node:test";
import assert from "node:assert/strict";

import { authorize } from "../src/middleware/authMiddleware.js";
import { AppError } from "../src/utils/AppError.js";
import {
  validateCreateAlert,
  validateRegister,
  validateRoleUpdate,
  validateStatusUpdate,
  validateUpdateAlert,
} from "../src/utils/validator.js";

test("validateRegister enforces strong password and valid phone", () => {
  const weakErr = validateRegister({
    name: "Ritesh Chand",
    email: "ritesh@example.com",
    password: "passwordonly",
    confirmPassword: "passwordonly",
    acceptedTerms: true,
  });
  assert.match(weakErr, /uppercase.*lowercase.*number/i);

  const phoneErr = validateRegister({
    name: "Ritesh Chand",
    email: "ritesh@example.com",
    phone: "abc",
    password: "Password123",
    confirmPassword: "Password123",
    acceptedTerms: true,
  });
  assert.match(phoneErr, /phone/i);

  const valid = validateRegister({
    name: "Ritesh Chand",
    email: "ritesh@example.com",
    phone: "+977-9841234567",
    location: "Kathmandu",
    password: "Password123",
    confirmPassword: "Password123",
    acceptedTerms: true,
  });
  assert.equal(valid, null);
});

test("validateCreateAlert validates required fields and enum values", () => {
  const invalidCategory = validateCreateAlert({
    title: "Flash Flood",
    description: "Water level rising rapidly in Bagmati river.",
    category: "tsunami",
    severity: "high",
    location: "Kathmandu",
  });
  assert.match(invalidCategory, /Category must be one of/i);

  const valid = validateCreateAlert({
    title: "Flash Flood Warning",
    description: "Water level rising rapidly in Bagmati river.",
    category: "flood",
    severity: "critical",
    location: "Kathmandu",
    status: "active",
  });
  assert.equal(valid, null);
});

test("validateUpdateAlert allows partial updates and rejects invalid status", () => {
  assert.equal(validateUpdateAlert({ status: "resolved" }), null);
  const err = validateUpdateAlert({ status: "archived" });
  assert.match(err, /Status must be one of/i);
});

test("RBAC role and status validators enforce allowed values", () => {
  assert.equal(validateRoleUpdate({ role: "responder" }), null);
  assert.match(validateRoleUpdate({ role: "superadmin" }), /Role must be one of/i);
  assert.equal(validateStatusUpdate({ status: "suspended" }), null);
  assert.match(validateStatusUpdate({ status: "deleted" }), /Status must be one of/i);
});

test("authorize enforces RBAC across user, responder, and admin roles", () => {
  const responderOrAdmin = authorize("admin", "responder");
  const adminOnly = authorize("admin");

  let passed = false;
  responderOrAdmin({ user: { role: "responder" } }, {}, () => {
    passed = true;
  });
  assert.equal(passed, true);

  assert.throws(
    () => responderOrAdmin({ user: { role: "user" } }, {}, () => {}),
    (err) => err instanceof AppError && err.status === 403
  );

  assert.throws(
    () => adminOnly({ user: { role: "responder" } }, {}, () => {}),
    (err) => err instanceof AppError && err.status === 403
  );
});
