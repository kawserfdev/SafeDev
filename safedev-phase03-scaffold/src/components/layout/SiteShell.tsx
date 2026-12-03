import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="sd-skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="sd-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
