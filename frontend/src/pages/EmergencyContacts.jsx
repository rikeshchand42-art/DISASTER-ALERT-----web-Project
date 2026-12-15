import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { EMERGENCY_CONTACTS } from "../data/emergencyData";

export default function EmergencyContacts() {
  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <Badge tone="critical">24/7 Response Hotlines</Badge>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
          Emergency Contacts &amp; Agencies
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Direct toll-free numbers and dispatch centers for immediate disaster
          assistance.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EMERGENCY_CONTACTS.map((contact) => (
            <Card key={contact.agency} className="flex flex-col justify-between">
              <div>
                <Badge tone="neutral">{contact.category}</Badge>
                <h2 className="mt-3 text-lg font-bold text-navy-900">
                  {contact.agency}
                </h2>
                <p className="mt-1 text-xs text-slate-500">{contact.coverage}</p>
              </div>
              <div className="mt-5 border-t border-slate-100 pt-3">
                <a
                  href={`tel:${contact.number}`}
                  className="text-2xl font-extrabold tracking-tight text-alert-600 hover:underline"
                >
                  {contact.number}
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
