import { Link, Navigate } from "react-router-dom";
import Container from "../layout/Container";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { useAuth } from "../../context/authStore";

/**
 * Route guard that enforces authentication and optional RBAC roles.
 */
export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth();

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

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <section className="bg-slate-50 py-16">
        <Container className="max-w-xl">
          <Card className="text-center">
            <Badge tone="critical">403 Forbidden</Badge>
            <h1 className="mt-3 text-2xl font-bold text-navy-900">
              Insufficient Permissions
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Your current role (<span className="font-semibold uppercase">{user.role}</span>)
              does not have access to this area. Required role:{" "}
              <span className="font-semibold uppercase">
                {allowedRoles.join(" or ")}
              </span>
              .
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button as={Link} to="/dashboard">
                Back to Dashboard
              </Button>
              <Button as={Link} to="/alerts" variant="outline">
                View Alerts
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    );
  }

  return children;
}
