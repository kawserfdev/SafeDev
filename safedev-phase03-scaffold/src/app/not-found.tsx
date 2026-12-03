import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sd-section" style={{ borderBottom: "none" }}>
      <div className="sd-container">
        <p className="sd-eyebrow">HTTP 404</p>
        <h1 className="sd-h1">Page not found</h1>
        <p className="sd-lead">
          The page you requested does not exist or is not currently published. Continue from one of
          the active SafeDev Technologies destinations below.
        </p>
        <div className="sd-actions-row">
          <Link href="/" className="sd-btn sd-btn-primary">
            Back to Home
          </Link>
          <Link href="/services" className="sd-btn sd-btn-secondary">
            Explore Services
          </Link>
          <Link href="/how-we-work" className="sd-btn sd-btn-secondary">
            How We Work
          </Link>
          <Link href="/contact" className="sd-btn sd-btn-secondary">
            Start a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
