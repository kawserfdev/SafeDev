"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavDrawer({
  isOpen,
  onClose,
  triggerRef,
}: MobileNavDrawerProps) {
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousPathRef = useRef(pathname);
  const wasOpenRef = useRef(false);
  const skipFocusRestoreRef = useRef(false);

  // Close drawer cleanly on route change without pulling focus back to the trigger
  useEffect(() => {
    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;
      if (isOpen) {
        skipFocusRestoreRef.current = true;
        onClose();
      }
    }
  }, [pathname, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const shouldRestore = !skipFocusRestoreRef.current;
        skipFocusRestoreRef.current = false;
        const trigger = triggerRef.current;
        if (shouldRestore && trigger && trigger.offsetParent !== null) {
          trigger.focus();
        }
      }
      return;
    }

    wasOpenRef.current = true;
    skipFocusRestoreRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className="sd-drawer-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className="sd-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
      >
        <div className="sd-drawer-top">
          <h2 id="mobile-nav-title" className="sd-drawer-title">
            {SITE_CONFIG.brandName}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            className="sd-drawer-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        </div>

        <nav className="sd-drawer-nav" aria-label="Mobile primary navigation">
          <Link
            href="/"
            className="sd-drawer-link"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => {
              skipFocusRestoreRef.current = true;
              onClose();
            }}
          >
            Home
          </Link>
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
                className="sd-drawer-link"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  skipFocusRestoreRef.current = true;
                  onClose();
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="sd-drawer-footer">
          <Link
            href={SITE_CONFIG.cta.href}
            className="sd-btn sd-btn-primary"
            onClick={() => {
              skipFocusRestoreRef.current = true;
              onClose();
            }}
          >
            {SITE_CONFIG.cta.label}
          </Link>
          <p className="sd-card-body" style={{ fontSize: "0.8125rem" }}>
            {SITE_CONFIG.headquartersLine}
          </p>
        </div>
      </div>
    </div>
  );
}
