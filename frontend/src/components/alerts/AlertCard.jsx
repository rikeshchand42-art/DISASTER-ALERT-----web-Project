import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const SEVERITY_TONE = {
  critical: "critical",
  high: "warning",
  moderate: "warning",
  low: "safe",
};

const STATUS_TONE = {
  active: "critical",
  monitoring: "warning",
  resolved: "safe",
};

export default function AlertCard({
  alert,
  canEdit = false,
  canDelete = false,
  onEdit,
  onDelete,
}) {
  return (
    <Card className="flex flex-col justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={SEVERITY_TONE[alert.severity] || "neutral"}>
              {alert.severity.toUpperCase()}
            </Badge>
            <Badge tone={STATUS_TONE[alert.status] || "neutral"}>
              {alert.status.toUpperCase()}
            </Badge>
            <Badge tone="neutral">{alert.category}</Badge>
          </div>
          <span className="text-xs text-slate-500">
            {new Date(alert.created_at).toLocaleDateString()}
          </span>
        </div>

        <Link
          to={`/alerts/${alert.id}`}
          className="mt-3 block text-lg font-bold text-navy-900 hover:text-alert-600"
        >
          {alert.title}
        </Link>

        <p className="mt-1 text-xs font-medium text-slate-500">
          Location: {alert.location}
          {alert.author_name ? ` • Issued by ${alert.author_name}` : ""}
        </p>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {alert.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <Button as={Link} to={`/alerts/${alert.id}`} variant="outline">
          View Details
        </Button>

        {(canEdit || canDelete) && (
          <div className="flex items-center gap-2">
            {canEdit && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => onEdit?.(alert)}
              >
                Edit
              </Button>
            )}
            {canDelete && (
              <Button
                type="button"
                variant="ghost"
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
                onClick={() => onDelete?.(alert)}
              >
                Delete
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
