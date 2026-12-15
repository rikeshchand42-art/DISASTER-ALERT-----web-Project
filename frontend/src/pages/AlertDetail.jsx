import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import AlertBanner from "../components/ui/AlertBanner";
import AlertFormModal from "../components/alerts/AlertFormModal";
import { useAuth } from "../context/authStore";
import {
  deleteAlert,
  fetchAlertById,
  updateAlert,
} from "../services/alertService";

const SEVERITY_TONE = {
  critical: "critical",
  high: "warning",
  moderate: "warning",
  low: "safe",
};

export default function AlertDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editOpen, setEditOpen] = useState(false);

  const canManage = Boolean(user && ["admin", "responder"].includes(user.role));
  const canDelete = Boolean(user && user.role === "admin");

  useEffect(() => {
    let active = true;
    fetchAlertById(id)
      .then((data) => {
        if (active) {
          setAlert(data.alert);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load disaster alert.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  async function handleUpdate(payload) {
    const data = await updateAlert(alert.id, payload);
    setAlert(data.alert);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete alert "${alert.title}" permanently?`)) return;
    try {
      await deleteAlert(alert.id);
      navigate("/alerts");
    } catch (err) {
      setError(err.message || "Unable to delete alert.");
    }
  }

  if (loading) {
    return (
      <Container className="py-16 text-center text-sm text-slate-600">
        Loading alert details...
      </Container>
    );
  }

  if (error || !alert) {
    return (
      <Container className="max-w-2xl py-16">
        <AlertBanner variant="error" title="Alert unavailable">
          {error || "This disaster alert could not be found."}
        </AlertBanner>
        <div className="mt-6">
          <Button as={Link} to="/alerts" variant="outline">
            Back to Alerts
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container className="max-w-3xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Button as={Link} to="/alerts" variant="ghost">
            &larr; Back to Alerts
          </Button>
          {(canManage || canDelete) && (
            <div className="flex items-center gap-2">
              {canManage && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setEditOpen(true)}
                >
                  Edit Alert
                </Button>
              )}
              {canDelete && (
                <Button
                  type="button"
                  variant="outline"
                  className="border-red-200 text-red-700 hover:bg-red-50"
                  onClick={handleDelete}
                >
                  Delete Alert
                </Button>
              )}
            </div>
          )}
        </div>

        <Card>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={SEVERITY_TONE[alert.severity] || "neutral"}>
              {alert.severity.toUpperCase()}
            </Badge>
            <Badge tone="neutral">{alert.category}</Badge>
            <Badge tone={alert.status === "resolved" ? "safe" : "warning"}>
              {alert.status.toUpperCase()}
            </Badge>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            {alert.title}
          </h1>

          <dl className="mt-4 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Affected Area</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {alert.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Issued By</dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {alert.author_name || "Emergency Operations Center"}
                {alert.author_role ? ` (${alert.author_role})` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Published</dt>
              <dd className="mt-0.5 text-slate-700">
                {new Date(alert.created_at).toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Last Updated</dt>
              <dd className="mt-0.5 text-slate-700">
                {new Date(alert.updated_at).toLocaleString()}
              </dd>
            </div>
          </dl>

          <div className="mt-6 space-y-5">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                Situation Summary
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {alert.description}
              </p>
            </div>

            {alert.instructions && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h2 className="text-sm font-bold text-amber-900">
                  Recommended Safety Actions
                </h2>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-amber-900/90">
                  {alert.instructions}
                </p>
              </div>
            )}
          </div>
        </Card>
      </Container>

      <AlertFormModal
        open={editOpen}
        initialAlert={alert}
        onClose={() => setEditOpen(false)}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
