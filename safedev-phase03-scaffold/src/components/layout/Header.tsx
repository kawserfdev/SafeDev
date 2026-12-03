"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset mobile drawer cleanly when resizing above 1100px collapse boundary
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1101px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="sd-header" data-scrolled={scrolled ? "true" : "false"}>
        <div className="sd-container sd-header-inner">
          <Link
            href="/"
            className="sd-wordmark"
            aria-label={`${SITE_CONFIG.brandName} Home`}
          >
            <img
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={36}
              height={36}
              decoding="async"
              className="sd-logo-mark"
            />
            <span className="sd-wordmark-text">{SITE_CONFIG.brandName}</span>
          </Link>

          <nav className="sd-nav-desktop" aria-label="Primary navigation">
            {SITE_CONFIG.primaryNav.map((item) => {
              const isHashLink = item.href.includes("#");
              const isActive =
                !isHashLink &&
                (pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(`${item.href}/`)));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="sd-nav-link"
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="sd-header-actions">
            <Link
              href={SITE_CONFIG.cta.href}
              className="sd-btn sd-btn-primary sd-header-cta"
            >
              {SITE_CONFIG.cta.label}
            </Link>

            <button
              ref={triggerRef}
              type="button"
              className="sd-menu-trigger"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "✕" : "≡"}</span>
            </button>
          </div>
        </div>
      </header>
      <div className="sd-header-spacer" aria-hidden="true" />

      <noscript>
        <nav className="sd-noscript-nav" aria-label="No-script primary navigation">
          <div className="sd-container sd-noscript-nav-inner">
            <Link href="/">Home</Link>
            {SITE_CONFIG.primaryNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </noscript>

      <MobileNavDrawer
        isOpen={menuOpen}
        onClose={closeMenu}
        triggerRef={triggerRef}
      />
    </>
  );
}
