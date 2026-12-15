const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const PASSWORD_STRENGTH_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

const VALID_CATEGORIES = [
  "earthquake",
  "flood",
  "landslide",
  "fire",
  "weather",
  "other",
];
const VALID_SEVERITIES = ["low", "moderate", "high", "critical"];
const VALID_STATUSES = ["active", "monitoring", "resolved"];
const VALID_ROLES = ["admin", "responder", "user"];
const VALID_USER_STATUSES = ["active", "suspended"];

export function validateRegister(body) {
  const { name, email, phone, location, password, confirmPassword, acceptedTerms } =
    body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Full name must be at least 2 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (phone !== undefined && phone !== null && String(phone).trim() !== "") {
    if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
      return "Phone number must be 7 to 20 valid characters";
    }
  }
  if (
    location !== undefined &&
    (typeof location !== "string" || location.trim().length < 2)
  ) {
    return "Location must be at least 2 characters";
  }
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (!PASSWORD_STRENGTH_REGEX.test(password)) {
    return "Password must include at least one uppercase letter, one lowercase letter, and one number";
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return "Passwords do not match";
  }
  if (acceptedTerms !== true) {
    return "You must accept the Terms and Conditions to register";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Enter a valid email address";
  }
  return null;
}

export function validateUpdateProfile(body) {
  const { name, phone, location } = body ?? {};
  if (
    name !== undefined &&
    (typeof name !== "string" || name.trim().length < 2)
  ) {
    return "Full name must be at least 2 characters";
  }
  if (phone !== undefined && phone !== null && String(phone).trim() !== "") {
    if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
      return "Phone number must be 7 to 20 valid characters";
    }
  }
  if (
    location !== undefined &&
    (typeof location !== "string" || location.trim().length < 2)
  ) {
    return "Location must be at least 2 characters";
  }
  return null;
}

export function validateChangePassword(body) {
  const { currentPassword, newPassword } = body ?? {};
  if (!currentPassword || !newPassword) {
    return "Current password and new password are required";
  }
  if (typeof newPassword !== "string" || newPassword.length < 8) {
    return "New password must be at least 8 characters";
  }
  if (newPassword.length > 72) {
    return "New password must be at most 72 characters";
  }
  if (!PASSWORD_STRENGTH_REGEX.test(newPassword)) {
    return "New password must include at least one uppercase letter, one lowercase letter, and one number";
  }
  return null;
}

export function validateCreateAlert(body) {
  const { title, description, category, severity, location, status } =
    body ?? {};
  if (typeof title !== "string" || title.trim().length < 4) {
    return "Alert title must be at least 4 characters";
  }
  if (title.trim().length > 160) {
    return "Alert title must be at most 160 characters";
  }
  if (typeof description !== "string" || description.trim().length < 10) {
    return "Alert description must be at least 10 characters";
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return `Category must be one of: ${VALID_CATEGORIES.join(", ")}`;
  }
  if (severity !== undefined && !VALID_SEVERITIES.includes(severity)) {
    return `Severity must be one of: ${VALID_SEVERITIES.join(", ")}`;
  }
  if (typeof location !== "string" || location.trim().length < 2) {
    return "Affected location is required";
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return `Status must be one of: ${VALID_STATUSES.join(", ")}`;
  }
  return null;
}

export function validateUpdateAlert(body) {
  const { title, description, category, severity, location, status } =
    body ?? {};
  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim().length < 4 || title.trim().length > 160)
  ) {
    return "Alert title must be between 4 and 160 characters";
  }
  if (
    description !== undefined &&
    (typeof description !== "string" || description.trim().length < 10)
  ) {
    return "Alert description must be at least 10 characters";
  }
  if (category !== undefined && !VALID_CATEGORIES.includes(category)) {
    return `Category must be one of: ${VALID_CATEGORIES.join(", ")}`;
  }
  if (severity !== undefined && !VALID_SEVERITIES.includes(severity)) {
    return `Severity must be one of: ${VALID_SEVERITIES.join(", ")}`;
  }
  if (
    location !== undefined &&
    (typeof location !== "string" || location.trim().length < 2)
  ) {
    return "Affected location must be at least 2 characters";
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return `Status must be one of: ${VALID_STATUSES.join(", ")}`;
  }
  return null;
}

export function validateRoleUpdate(body) {
  const { role } = body ?? {};
  if (!VALID_ROLES.includes(role)) {
    return `Role must be one of: ${VALID_ROLES.join(", ")}`;
  }
  return null;
}

export function validateStatusUpdate(body) {
  const { status } = body ?? {};
  if (!VALID_USER_STATUSES.includes(status)) {
    return `Status must be one of: ${VALID_USER_STATUSES.join(", ")}`;
  }
  return null;
}
