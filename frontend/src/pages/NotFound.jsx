import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold tracking-wider text-alert-600 uppercase">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        The page you requested does not exist or has been moved. Return to the
        DisasterAlert home page.
      </p>
      <Button as={Link} to="/" className="mt-6">
        Back to Home
      </Button>
    </Container>
  );
}
