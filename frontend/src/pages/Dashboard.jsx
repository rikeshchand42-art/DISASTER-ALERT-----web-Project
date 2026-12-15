import { Navigate, Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { useAuth } from "../context/authStore";

function formatCreatedAt(value) {
  if (!value) return "Unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function Dashboard() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <Container className="py-16 text-center text-sm text-slate-600">
        Verifying your session...
      </Container>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const createdAtFormatted = formatCreatedAt(user.created_at);

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="safe">Authenticated Session</Badge>
              <Badge tone={user.role === "admin" ? "warning" : "neutral"}>
                Role: {user.role}
              </Badge>
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Your community disaster notification profile is active.
            </p>
          </div>
          <Button type="button" variant="secondary" onClick={logout}>
            Sign out
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              User Name
            </p>
            <p className="mt-2 text-lg font-bold text-navy-900">{user.name}</p>
          </Card>

          <Card>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Role
            </p>
            <p className="mt-2 text-lg font-bold text-navy-900 capitalize">
              {user.role}
            </p>
          </Card>

          <Card>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Account Created
            </p>
            <p className="mt-2 text-sm font-semibold text-navy-900">
              {createdAtFormatted}
            </p>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Card>
            <h2 className="text-base font-bold text-navy-900">
              Account Details
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Full Name</dt>
                <dd className="font-medium text-slate-900">{user.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-medium text-slate-900">{user.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">District / Location</dt>
                <dd className="font-medium text-slate-900">
                  {user.location || "Kathmandu, Nepal"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Phone</dt>
                <dd className="font-medium text-slate-900">
                  {user.phone || "Not provided"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Role &amp; Status</dt>
                <dd className="font-medium text-slate-900 uppercase">
                  {user.role} &middot; {user.status}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Created At</dt>
                <dd className="font-medium text-slate-900">
                  {createdAtFormatted}
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h2 className="text-base font-bold text-navy-900">
              Compliance &amp; Readiness
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Terms and Conditions:{" "}
              <span className="font-semibold text-emerald-700">
                {user.accepted_terms ? "Accepted" : "Pending"}
              </span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Manage active disaster advisories, review preparedness guides, or
              update your notification profile.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button as={Link} to="/alerts">
                Disaster Alerts
              </Button>
              <Button as={Link} to="/profile" variant="outline">
                Edit Profile
              </Button>
              {user.role === "admin" && (
                <Button as={Link} to="/admin" variant="secondary">
                  Admin RBAC Panel
                </Button>
              )}
              <Button as={Link} to="/terms" variant="ghost">
                Review Terms
              </Button>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
