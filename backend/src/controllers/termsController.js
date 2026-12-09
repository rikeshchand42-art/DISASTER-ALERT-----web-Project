const TERMS_DOCUMENT = {
  version: "1.0",
  effectiveDate: "2026-12-01",
  title: "Terms and Conditions — Disaster Alert and Community Notification System",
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

export function getTerms(req, res) {
  res.json(TERMS_DOCUMENT);
}
