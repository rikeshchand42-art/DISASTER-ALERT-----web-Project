import { useCallback, useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import AlertBanner from "../components/ui/AlertBanner";
import AlertCard from "../components/alerts/AlertCard";
import AlertFormModal from "../components/alerts/AlertFormModal";
import { useAuth } from "../context/authStore";
import {
  createAlert,
  deleteAlert,
  fetchAlerts,
  updateAlert,
} from "../services/alertService";

const CATEGORY_FILTERS = [
  { value: "", label: "All Categories" },
  { value: "flood", label: "Flood" },
  { value: "earthquake", label: "Earthquake" },
  { value: "landslide", label: "Landslide" },
  { value: "fire", label: "Fire" },
  { value: "weather", label: "Weather" },
  { value: "other", label: "Other" },
];

const SEVERITY_FILTERS = [
  { value: "", label: "All Severities" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "moderate", label: "Moderate" },
  { value: "low", label: "Low" },
];

const STATUS_FILTERS = [
  { value: "", label: "All Statuses" },
  { value: "active", label: "Active" },
  { value: "monitoring", label: "Monitoring" },
  { value: "resolved", label: "Resolved" },
];

export default function Alerts() {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, critical: 0, resolved: 0 });
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    severity: "",
    status: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAlert, setEditingAlert] = useState(null);

  const canManage = Boolean(user && ["admin", "responder"].includes(user.role));
  const canDelete = Boolean(user && user.role === "admin");

  const loadAlerts = useCallback(async () => {
    try {
      const data = await fetchAlerts(filters);
      setAlerts(data.alerts || []);
      if (data.stats) setStats(data.stats);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load disaster alerts.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    let active = true;
    fetchAlerts(filters)
      .then((data) => {
        if (active) {
          setAlerts(data.alerts || []);
          if (data.stats) setStats(data.stats);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load disaster alerts.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters]);

  function handleFilterChange(event) {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  function handleOpenCreate() {
    setEditingAlert(null);
    setModalOpen(true);
  }

  function handleOpenEdit(alert) {
    setEditingAlert(alert);
    setModalOpen(true);
  }

  async function handleSaveAlert(payload) {
    if (editingAlert) {
      await updateAlert(editingAlert.id, payload);
      setFeedback(`Updated alert "${payload.title}".`);
    } else {
      await createAlert(payload);
      setFeedback(`Published new alert "${payload.title}".`);
    }
    await loadAlerts();
  }

  async function handleDeleteAlert(alert) {
    if (!window.confirm(`Delete alert "${alert.title}" permanently?`)) return;
    try {
      await deleteAlert(alert.id);
      setFeedback(`Deleted alert "${alert.title}".`);
      await loadAlerts();
    } catch (err) {
      setError(err.message || "Failed to delete alert.");
    }
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge tone="critical">Live Hazard Feed</Badge>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
              Disaster Alerts &amp; Advisories
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Verified community notifications filtered by hazard, severity, and
              response status.
            </p>
          </div>
          {canManage && (
            <Button type="button" onClick={handleOpenCreate}>
              + Publish Alert
            </Button>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <Card className="p-4">
            <p className="text-xs font-medium text-slate-500">Total Alerts</p>
            <p className="mt-1 text-2xl font-bold text-navy-900">{stats.total}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs font-medium text-slate-500">Active Advisories</p>
            <p className="mt-1 text-2xl font-bold text-alert-600">{stats.active}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs font-medium text-slate-500">Critical Unresolved</p>
            <p className="mt-1 text-2xl font-bold text-red-700">{stats.critical}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs font-medium text-slate-500">Resolved</p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">{stats.resolved}</p>
          </Card>
        </div>

        {user && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
            Signed in as{" "}
            <span className="font-semibold uppercase text-navy-900">
              {user.role}
            </span>
            {user.role === "admin" &&
              " — Full CRUD access: you can publish, edit, and permanently delete alerts."}
            {user.role === "responder" &&
              " — Responder access: you can publish and update alerts (deletion restricted to admins)."}
            {user.role === "user" &&
              " — Citizen access: read-only advisory view. Contact a responder or admin to issue updates."}
          </div>
        )}

        <Card className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              id="filter-search"
              name="search"
              label="Search"
              placeholder="Location, title, or keyword..."
              value={filters.search}
              onChange={handleFilterChange}
            />
            <Select
              id="filter-category"
              name="category"
              label="Category"
              value={filters.category}
              onChange={handleFilterChange}
              options={CATEGORY_FILTERS}
            />
            <Select
              id="filter-severity"
              name="severity"
              label="Severity"
              value={filters.severity}
              onChange={handleFilterChange}
              options={SEVERITY_FILTERS}
            />
            <Select
              id="filter-status"
              name="status"
              label="Status"
              value={filters.status}
              onChange={handleFilterChange}
              options={STATUS_FILTERS}
            />
          </div>
        </Card>

        {feedback && (
          <div className="mt-4">
            <AlertBanner variant="success" title="Action completed">
              {feedback}
            </AlertBanner>
          </div>
        )}

        {error && (
          <div className="mt-4">
            <AlertBanner variant="error" title="Could not load alerts">
              {error}
            </AlertBanner>
          </div>
        )}

        <div className="mt-6">
          {loading ? (
            <Card className="py-12 text-center text-sm text-slate-500">
              Loading disaster alerts...
            </Card>
          ) : alerts.length === 0 ? (
            <Card className="py-12 text-center text-sm text-slate-500">
              No disaster alerts match your current filters.
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {alerts.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  canEdit={canManage}
                  canDelete={canDelete}
                  onEdit={handleOpenEdit}
                  onDelete={handleDeleteAlert}
                />
              ))}
            </div>
          )}
        </div>
      </Container>

      <AlertFormModal
        open={modalOpen}
        initialAlert={editingAlert}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveAlert}
      />
    </section>
  );
}
