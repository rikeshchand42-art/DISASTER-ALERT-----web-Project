import Container from "../layout/Container";

const steps = [
  {
    number: "01",
    title: "Create your resident account",
    description:
      "Sign up with your name, email, phone number, and district, and review the community safety Terms and Conditions.",
  },
  {
    number: "02",
    title: "Stay connected to local feeds",
    description:
      "Log in securely to access your regional dashboard, verify active advisories, and keep your contact location updated.",
  },
  {
    number: "03",
    title: "Act early & coordinate safely",
    description:
      "Follow clear severity indicators and official emergency helplines when warnings are issued for your area.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-alert-600 uppercase">
            Workflow
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
            How the notification system works
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
