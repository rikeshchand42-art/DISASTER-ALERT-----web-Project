import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

const sampleAlerts = [
  {
    id: 1,
    severity: "critical",
    label: "Critical Warning",
    title: "Bagmati River Flood Advisory",
    area: "Lalitpur & Kathmandu Lowlands",
    time: "Updated 12 mins ago",
  },
  {
    id: 2,
    severity: "warning",
    label: "Moderate Watch",
    title: "Monsoon Landslide Preparedness",
    area: "Sindhupalchok Highway Corridor",
    time: "Updated 38 mins ago",
  },
  {
    id: 3,
    severity: "safe",
    label: "All Clear",
    title: "Pokhara Valley Seismic Check",
    area: "Kaski District",
    time: "Verified 1 hr ago",
  },
];

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-b from-slate-900 via-navy-900 to-navy-800 text-white">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Badge tone="critical" className="bg-red-500/15 text-red-200 ring-red-400/30">
            Community Early Warning Network
          </Badge>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Real-time disaster alerts for safer, prepared communities
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Receive verified flood, earthquake, landslide, and severe weather
            notifications tailored to your district—so families and local
            responders can act before emergencies escalate.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/register" className="sm:min-w-44">
              Register for Alerts
            </Button>
            <Button
              as={Link}
              to="/login"
              variant="outline"
              className="border-slate-600 bg-white/10 text-white hover:bg-white/20"
            >
              Sign In to Portal
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-700/80 pt-6">
            <div>
              <dt className="text-xs text-slate-400">Alert Coverage</dt>
              <dd className="mt-1 text-xl font-bold text-white">77 Districts</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Severity Tiers</dt>
              <dd className="mt-1 text-xl font-bold text-white">3 Levels</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Access Security</dt>
              <dd className="mt-1 text-xl font-bold text-white">JWT + Role</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div>
                <p className="text-sm font-semibold text-white">
                  Sample Alert Feed
                </p>
                <p className="text-xs text-slate-400">
                  Illustrative broadcast preview
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                System Active
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {sampleAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={alert.severity}>{alert.label}</Badge>
                    <span className="text-xs text-slate-400">{alert.time}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {alert.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{alert.area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
