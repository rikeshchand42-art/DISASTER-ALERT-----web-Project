import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-900 text-slate-300">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-base font-bold text-white">
              DisasterAlert &amp; Community Notification
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Early hazard awareness and community notification system designed
              to help residents prepare, verify advisories, and stay safe.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Quick Links</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/alerts" className="hover:text-white">
                  Live Disaster Alerts
                </Link>
              </li>
              <li>
                <Link to="/shelters" className="hover:text-white">
                  Emergency Shelters
                </Link>
              </li>
              <li>
                <Link to="/preparedness" className="hover:text-white">
                  Preparedness Guides
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="hover:text-white">
                  Emergency Hotlines
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">
              Nepal Emergency Helplines
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
              <li>Police Control: 100</li>
              <li>Fire Brigade: 101</li>
              <li>Ambulance Service: 102</li>
              <li>National Emergency Operation Center: 1149</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:justify-end">
          <p>&copy; {year} Disaster Alert System. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
