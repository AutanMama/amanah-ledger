import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="px-5 py-24 text-center">
      <p className="figure text-sm text-muted">404</p>
      <h1 className="mt-3 text-4xl font-bold">This page isn't in the ledger.</h1>
      <Button as={Link} to="/" className="mt-8">
        Back to the public ledger
      </Button>
    </section>
  );
}
