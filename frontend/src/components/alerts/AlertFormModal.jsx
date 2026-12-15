import { useState } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import AlertBanner from "../ui/AlertBanner";
import { validateAlertForm } from "../../utils/validators";

const CATEGORY_OPTIONS = [
  { value: "flood", label: "Flood" },
  { value: "earthquake", label: "Earthquake" },
  { value: "landslide", label: "Landslide" },
  { value: "fire", label: "Wildfire / Urban Fire" },
  { value: "weather", label: "Severe Weather" },
  { value: "other", label: "Other Hazard" },
];

const SEVERITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "moderate", label: "Moderate" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
];

const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "monitoring", label: "Monitoring" },
  { value: "resolved", label: "Resolved" },
];

function buildInitialForm(initialAlert) {
  if (!initialAlert) {
    return {
      title: "",
      description: "",
      category: "flood",
      severity: "moderate",
      location: "",
      instructions: "",
      status: "active",
    };
  }
  return {
    title: initialAlert.title || "",
    description: initialAlert.description || "",
    category: initialAlert.category || "flood",
    severity: initialAlert.severity || "moderate",
    location: initialAlert.location || "",
    instructions: initialAlert.instructions || "",
    status: initialAlert.status || "active",
  };
}

function AlertFormBody({ initialAlert, onClose, onSubmit }) {
  const [form, setForm] = useState(() => buildInitialForm(initialAlert));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateAlertForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        severity: form.severity,
        location: form.location.trim(),
        instructions: form.instructions.trim() || undefined,
        status: form.status,
      });
      onClose();
    } catch (error) {
      setServerError(error.message || "Unable to save disaster alert.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {serverError && (
        <AlertBanner variant="error" title="Save failed">
          {serverError}
        </AlertBanner>
      )}

      <Input
        id="alert-title"
        name="title"
        label="Alert Title"
        placeholder="Flash Flood Warning — Bagmati Corridor"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Select
          id="alert-category"
          name="category"
          label="Category"
          value={form.category}
          onChange={handleChange}
          options={CATEGORY_OPTIONS}
          error={errors.category}
        />
        <Select
          id="alert-severity"
          name="severity"
          label="Severity"
          value={form.severity}
          onChange={handleChange}
          options={SEVERITY_OPTIONS}
          error={errors.severity}
        />
        <Select
          id="alert-status"
          name="status"
          label="Status"
          value={form.status}
          onChange={handleChange}
          options={STATUS_OPTIONS}
        />
      </div>

      <Input
        id="alert-location"
        name="location"
        label="Affected Location"
        placeholder="Kathmandu & Lalitpur"
        value={form.location}
        onChange={handleChange}
        error={errors.location}
      />

      <Textarea
        id="alert-description"
        name="description"
        label="Situation Summary"
        rows={3}
        placeholder="Describe the hazard, affected zones, and immediate risk..."
        value={form.description}
        onChange={handleChange}
        error={errors.description}
      />

      <Textarea
        id="alert-instructions"
        name="instructions"
        label="Safety Instructions (optional)"
        rows={2}
        placeholder="Evacuation routes, shelter guidance, or emergency hotline reminders..."
        value={form.instructions}
        onChange={handleChange}
      />

      <div className="mt-2 flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting
            ? "Saving..."
            : initialAlert
            ? "Save Changes"
            : "Publish Alert"}
        </Button>
      </div>
    </form>
  );
}

export default function AlertFormModal({
  open,
  initialAlert = null,
  onClose,
  onSubmit,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialAlert ? "Update Disaster Alert" : "Publish New Disaster Alert"}
    >
      {open && (
        <AlertFormBody
          key={initialAlert?.id ?? "new"}
          initialAlert={initialAlert}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
}
