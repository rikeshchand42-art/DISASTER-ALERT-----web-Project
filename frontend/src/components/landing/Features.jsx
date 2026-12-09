import Container from "../layout/Container";
import Card from "../ui/Card";

const features = [
  {
    title: "Location-Aware Profiles",
    description:
      "Residents register with their city or district so notifications reach the right neighborhoods without noise.",
  },
  {
    title: "Verified Authority Control",
    description:
      "Role-based middleware ensures only authorized coordinators can issue official critical warnings.",
  },
  {
    title: "Protected Authentication",
    description:
      "HTTP-only JWT cookies, bcrypt password hashing, and rate-limited auth endpoints protect every account.",
  },
  {
    title: "Validated Submissions",
    description:
      "Server-side request validation and security headers safeguard the API against malformed or abusive traffic.",
  },
  {
    title: "Clear Terms & Accountability",
    description:
      "Mandatory acceptance of Terms and Conditions reinforces responsible reporting and emergency helpline awareness.",
  },
  {
    title: "Mobile-Ready Interface",
    description:
      "Responsive layout ensures advisories and login controls remain legible on phones during power or network stress.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-alert-600 uppercase">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            Built for speed, trust, and clarity
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every layer—from backend Express middleware to the React interface—is
            engineered for reliability during critical events.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <h3 className="text-base font-bold text-navy-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
