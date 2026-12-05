const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, confirmPassword, acceptedTerms } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Full name must be at least 2 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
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
  return null;
}

export function validateUpdateProfile(body) {
  const { name } = body ?? {};
  if (
    name !== undefined &&
    (typeof name !== "string" || name.trim().length < 2)
  ) {
    return "Full name must be at least 2 characters";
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
  return null;
}
