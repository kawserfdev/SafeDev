import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/site";
import { HOME_PDF_COPY } from "@/content/home-fixtures";
import { SiteShell } from "@/components/layout/SiteShell";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: HOME_PDF_COPY.metadata.title,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: HOME_PDF_COPY.metadata.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={SITE_CONFIG.locale} data-theme={SITE_CONFIG.theme}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
