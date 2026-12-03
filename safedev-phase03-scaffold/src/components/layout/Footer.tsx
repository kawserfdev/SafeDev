import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getPdfServiceAnchorHref, getPdfServices } from "@/content/repository";

export function Footer() {
  const services = getPdfServices();

  return (
    <footer className="sd-footer">
      <div className="sd-container">
        <div className="sd-footer-grid">
          <div>
            <Link href="/" className="sd-wordmark">
              <img
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={32}
                height={32}
                decoding="async"
                className="sd-logo-mark"
              />
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="sd-footer-tagline">{SITE_CONFIG.tagline}</p>
            <p className="sd-footer-location">{SITE_CONFIG.headquartersLine}</p>
            <p className="sd-footer-domain">{SITE_CONFIG.plannedWebsite}</p>
          </div>

          <div>
            <h2 className="sd-footer-heading">What We Build</h2>
            <ul className="sd-footer-list">
              {services.map((service) => (
                <li key={service.anchor}>
                  <Link href={getPdfServiceAnchorHref(service.anchor)}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="sd-footer-heading">Navigation</h2>
            <ul className="sd-footer-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/how-we-work">How We Work</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="sd-footer-meta">
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ·{" "}
            {SITE_CONFIG.headquartersLine} · {SITE_CONFIG.plannedWebsite}
          </p>
        </div>
      </div>
    </footer>
  );
}
