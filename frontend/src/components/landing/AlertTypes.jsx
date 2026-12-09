import Container from "../layout/Container";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

const hazards = [
  {
    title: "Flash Floods & River Surge",
    severity: "critical",
    tag: "High Priority",
    description:
      "Water-level threshold warnings for low-lying wards and riverbank settlements during peak monsoon rainfall.",
  },
  {
    title: "Seismic & Aftershock Advisories",
    severity: "critical",
    tag: "Instant Broadcast",
    description:
      "Rapid safety check-ins, assembly zone reminders, and structural safety bulletins following tremors.",
  },
  {
    title: "Landslides & Road Blockages",
    severity: "warning",
    tag: "Route Advisory",
    description:
      "Early slope-instability warnings and highway detour updates for hillside communities and travelers.",
  },
  {
    title: "Fire & Urban Hazards",
    severity: "warning",
    tag: "Local Dispatch",
    description:
      "Neighborhood evacuation notices and smoke advisories coordinated with municipal responders.",
  },
];

export default function AlertTypes() {
  return (
    <section id="hazards" className="bg-white py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-alert-600 uppercase">
            Hazard Coverage
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            Targeted notifications for every regional risk
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Alerts are categorized by urgency so residents immediately recognize
            when to prepare and when to evacuate.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {hazards.map((item) => (
            <Card key={item.title} className="flex flex-col justify-between">
              <div>
                <Badge tone={item.severity}>{item.tag}</Badge>
                <h3 className="mt-4 text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
