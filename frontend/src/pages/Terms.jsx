import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import AlertBanner from "../components/ui/AlertBanner";
import { fetchTerms } from "../services/authService";

const FALLBACK_TERMS = {
  version: "1.0",
  effectiveDate: "2026-12-01",
  title:
    "Terms and Conditions — Disaster Alert and Community Notification System",
  sections: [
    {
      id: "acceptance",
      heading: "1. Acceptance of Terms",
      body: "By registering for or accessing the Disaster Alert and Community Notification System, you agree to be bound by these Terms and Conditions and confirm that you are providing accurate contact and location information for community safety alerts.",
    },
    {
      id: "emergency-disclaimer",
      heading: "2. Emergency Services Disclaimer",
      body: "This platform provides community disaster notifications, preparedness advisories, and local hazard updates as a supplementary public safety tool. It does not replace official national emergency services (Police 100, Fire 101, Ambulance 102, or local disaster authorities). Always follow official evacuation orders.",
    },
    {
      id: "accurate-reporting",
      heading: "3. Accurate Information & Prohibited Conduct",
      body: "You agree not to submit false, misleading, or hoax disaster reports, impersonate emergency officials, or attempt to disrupt alert delivery or bypass rate-limiting and authentication controls.",
    },
    {
      id: "privacy-notifications",
      heading: "4. Privacy & Location-Based Notifications",
      body: "Your name, email, optional phone number, and district/location are stored securely and used solely to deliver relevant disaster notifications, verify account security, and coordinate community safety updates.",
    },
    {
      id: "account-suspension",
      heading: "5. Account Security & Suspension",
      body: "You are responsible for safeguarding your account credentials. Administrators may suspend accounts that violate these Terms, distribute misinformation, or compromise platform availability.",
    },
    {
      id: "liability",
      heading: "6. Limitation of Liability",
      body: "While we strive for timely and reliable alert delivery, network outages, power disruptions, and third-party infrastructure failures during disasters may affect delivery speed. The platform is provided on an 'as available' basis.",
    },
  ],
};

export default function Terms() {
  const [terms, setTerms] = useState(FALLBACK_TERMS);

  useEffect(() => {
    let active = true;

    async function loadTerms() {
      try {
        const data = await fetchTerms();
        if (active && data?.sections?.length) {
          setTerms(data);
        }
      } catch {
        // Keep built-in fallback terms when offline or backend is stopped
      }
    }

    loadTerms();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider text-alert-600 uppercase">
            Legal &amp; Safety Guidelines
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Version {terms.version} &middot; Effective {terms.effectiveDate}
          </p>
        </div>

        <AlertBanner variant="warning" title="Important Emergency Notice">
          This platform assists with community disaster preparedness and alerts,
          but never replaces official emergency responders. In a life-threatening
          situation, dial <strong>100</strong> (Police), <strong>101</strong>{" "}
          (Fire), or <strong>102</strong> (Ambulance) immediately.
        </AlertBanner>

        <Card className="mt-6 space-y-8 p-6 sm:p-8">
          <nav
            aria-label="Terms sections"
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Contents
            </p>
            <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
              {terms.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="font-medium text-navy-800 hover:text-alert-600 hover:underline"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6">
            {terms.sections.map((section) => (
              <article key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="text-lg font-bold text-navy-900">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Questions? Contact the system coordinator through the community
              portal.
            </p>
            <div className="flex gap-3">
              <Button as={Link} to="/register">
                Back to Registration
              </Button>
              <Button as={Link} to="/" variant="outline">
                Home
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
