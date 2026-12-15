import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import AlertBanner from "../components/ui/AlertBanner";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../context/authStore";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const registrationMessage = location.state?.message || "";

  const [form, setForm] = useState({
    email: location.state?.email || "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError("");
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    const fieldErrors = validateLogin(form);
    if (fieldErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/dashboard");
    } catch (error) {
      setServerError(
        error.message || "Unable to sign in. Check your credentials."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Sign in to DisasterAlert"
      subtitle="Access your community notification profile and active advisories."
      footer={
        <>
          New to the alert network?{" "}
          <Link
            to="/register"
            className="font-semibold text-alert-600 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {registrationMessage && !serverError && (
          <AlertBanner variant="success" title="Registration complete">
            {registrationMessage}
          </AlertBanner>
        )}

        {serverError && (
          <AlertBanner variant="error" title="Sign in failed">
            {serverError}
          </AlertBanner>
        )}

        <Input
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
        />

        <Button type="submit" disabled={submitting} className="mt-1 w-full">
          {submitting ? "Signing in..." : "Sign in"}
        </Button>

        <p className="text-center text-xs text-slate-500">
          By signing in, you continue to abide by our{" "}
          <Link to="/terms" className="font-medium text-slate-700 underline">
            Terms and Conditions
          </Link>
          .
        </p>
      </form>
    </AuthCard>
  );
}
