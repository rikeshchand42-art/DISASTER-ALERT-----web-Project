import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import AlertBanner from "../components/ui/AlertBanner";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../context/authStore";
import { getPasswordStrength, validateRegister } from "../utils/validators";

export default function Register() {
  const { user, loading, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "Kathmandu, Nepal",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const strength = getPasswordStrength(form.password);

  function handleBlur(event) {
    const { name } = event.target;
    const fieldErrors = validateRegister(form);
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  }

  function handleChange(event) {
    const { name, type, checked, value } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        location: form.location.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        acceptedTerms: form.acceptedTerms,
      });
      navigate("/login", {
        state: {
          message: "Account created successfully. Please sign in.",
          email: form.email.trim(),
        },
      });
    } catch (error) {
      setServerError(
        error.message || "Registration failed. Please verify your details."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your alert account"
      subtitle="Register to receive verified disaster notifications for your area."
      footer={
        <>
          Already registered?{" "}
          <Link
            to="/login"
            className="font-semibold text-alert-600 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {serverError && (
          <AlertBanner variant="error" title="Registration failed">
            {serverError}
          </AlertBanner>
        )}

        <Input
          id="name"
          name="name"
          label="Full name"
          placeholder="Ritesh Chand"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="phone"
            name="phone"
            type="tel"
            label="Phone (optional)"
            placeholder="+977-98XXXXXXXX"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
          />

          <Input
            id="location"
            name="location"
            label="District / City"
            placeholder="Kathmandu, Nepal"
            value={form.location}
            onChange={handleChange}
            error={errors.location}
          />
        </div>

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
        />

        {form.password && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs">
            <div className="flex items-center justify-between font-medium text-slate-700">
              <span>Password strength</span>
              <span
                className={
                  strength.label === "Strong"
                    ? "text-emerald-700"
                    : strength.label === "Medium"
                    ? "text-amber-700"
                    : "text-red-600"
                }
              >
                {strength.label}
              </span>
            </div>
            <div className="mt-1.5 grid grid-cols-5 gap-1">
              {[1, 2, 3, 4, 5].map((bar) => (
                <span
                  key={bar}
                  className={`h-1.5 rounded-full ${
                    strength.score >= bar
                      ? strength.label === "Strong"
                        ? "bg-emerald-500"
                        : strength.label === "Medium"
                        ? "bg-amber-500"
                        : "bg-red-500"
                      : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <p className="mt-1.5 text-slate-500">
              Use 8+ chars with uppercase, lowercase, and a number.
            </p>
          </div>
        )}

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.confirmPassword}
        />

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
            <input
              id="acceptedTerms"
              name="acceptedTerms"
              type="checkbox"
              checked={form.acceptedTerms}
              onChange={handleChange}
              aria-invalid={errors.acceptedTerms ? "true" : "false"}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-alert-600"
            />
            <span>
              I have read and agree to the{" "}
              <Link
                to="/terms"
                className="font-semibold text-alert-600 underline hover:text-alert-700"
              >
                Terms and Conditions
              </Link>{" "}
              of the Disaster Alert and Community Notification System.
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.acceptedTerms}
            </p>
          )}
        </div>

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
