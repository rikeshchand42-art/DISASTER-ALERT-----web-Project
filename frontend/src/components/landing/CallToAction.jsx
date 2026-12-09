import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="bg-slate-100 py-14 sm:py-16">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Be ready before the next emergency
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Register in less than a minute to receive community alerts and
              keep your household connected.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button as={Link} to="/register">
              Create Account
            </Button>
            <Button
              as={Link}
              to="/terms"
              variant="outline"
              className="border-slate-600 bg-transparent text-white hover:bg-slate-800"
            >
              Read Terms
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
