const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;
const PASSWORD_STRENGTH_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

export function getPasswordStrength(password = "") {
  const checks = {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;
  let label = "Weak";
  if (score >= 5) label = "Strong";
  else if (score >= 3) label = "Medium";

  return { score, label, checks };
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email address is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
}

export function validateRegister({
  name,
  email,
  phone,
  location,
  password,
  confirmPassword,
  acceptedTerms,
}) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  }

  if (!email.trim()) {
    errors.email = "Email address is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (phone && phone.trim() && !PHONE_REGEX.test(phone.trim())) {
    errors.phone = "Enter a valid phone number (7–20 digits)";
  }

  if (!location.trim() || location.trim().length < 2) {
    errors.location = "City or district is required for local alerts";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  } else if (!PASSWORD_STRENGTH_REGEX.test(password)) {
    errors.password =
      "Include at least one uppercase letter, one lowercase letter, and one number";
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!acceptedTerms) {
    errors.acceptedTerms =
      "You must read and accept the Terms and Conditions to continue";
  }

  return errors;
}

export function validateProfileUpdate({ name, phone, location }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  }
  if (phone && phone.trim() && !PHONE_REGEX.test(phone.trim())) {
    errors.phone = "Enter a valid phone number (7–20 digits)";
  }
  if (!location || location.trim().length < 2) {
    errors.location = "Location must be at least 2 characters";
  }
  return errors;
}

export function validateChangePassword({
  currentPassword,
  newPassword,
  confirmNewPassword,
}) {
  const errors = {};
  if (!currentPassword) {
    errors.currentPassword = "Current password is required";
  }
  if (!newPassword || newPassword.length < 8) {
    errors.newPassword = "New password must be at least 8 characters";
  } else if (!PASSWORD_STRENGTH_REGEX.test(newPassword)) {
    errors.newPassword =
      "Include at least one uppercase letter, one lowercase letter, and one number";
  }
  if (confirmNewPassword !== newPassword) {
    errors.confirmNewPassword = "New passwords do not match";
  }
  return errors;
}

export function validateAlertForm({ title, description, category, severity, location }) {
  const errors = {};
  if (!title || title.trim().length < 4) {
    errors.title = "Alert title must be at least 4 characters";
  } else if (title.trim().length > 160) {
    errors.title = "Alert title must be at most 160 characters";
  }
  if (!description || description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters";
  }
  if (!category) {
    errors.category = "Select a hazard category";
  }
  if (!severity) {
    errors.severity = "Select a severity level";
  }
  if (!location || location.trim().length < 2) {
    errors.location = "Affected location is required";
  }
  return errors;
}
