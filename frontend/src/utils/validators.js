const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email address is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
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

  if (!location.trim()) {
    errors.location = "City or district is required for local alerts";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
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
