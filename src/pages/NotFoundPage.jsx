import { Link } from "../router/Router.jsx";

export default function NotFoundPage() {
  return (
    <section className="page page--narrow">
      <header className="page__head">
        <p className="mono">404</p>
        <h1>This page does not exist.</h1>
        <p className="page__lede">
          The link may be old, or the project may have moved.
        </p>
      </header>

      <p className="case__back">
        <Link to="/" className="link-rule">
          ← Back to the index
        </Link>
      </p>
    </section>
  );
}
