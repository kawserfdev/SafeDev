import type { Metadata } from "next";
import { STRESS_TEST_SERVICE_FIXTURE } from "@/content/fixtures";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import {
  ContentDegradedState,
  ContentEmptyState,
} from "@/components/ui/SharedBlocks";

export const metadata: Metadata = {
  title: "Isolated Verification Harness",
  robots: { index: false, follow: false },
};

/**
 * Isolated Phase 03 verification harness — strictly excluded from public navigation & footer.
 * Exercises: (1) Long-title + 4-paragraph + missing-media Service Detail stress test,
 * (2) Empty content state, (3) Degraded/transient data error state, and
 * (4) Direction B (Light-Editorial) semantic token preview via data-theme="light".
 */
export default function VerifyStatesPage() {
  return (
    <div>
      <ServiceDetailView service={STRESS_TEST_SERVICE_FIXTURE} isIsolatedPreview />

      <section className="sd-section">
        <div className="sd-container" style={{ display: "grid", gap: 24 }}>
          <p className="sd-eyebrow">ISOLATED STATE VERIFICATION · EMPTY &amp; DEGRADED</p>
          <div data-testid="verify-empty-state">
            <ContentEmptyState
              title="No published articles are available right now."
              message="Explore our engineering capabilities or start a project conversation."
            />
          </div>
          <div data-testid="verify-degraded-state">
            <ContentDegradedState />
          </div>
        </div>
      </section>

      <section
        className="sd-section"
        data-theme="light"
        data-testid="verify-light-theme"
        style={{
          background: "var(--sd-bg-canvas)",
          color: "var(--sd-text-primary)",
          borderBottom: "none",
        }}
      >
        <div className="sd-container">
          <p className="sd-eyebrow">DIRECTION B — ARCHITECTURAL PAPER (LIGHT-EDITORIAL TOKEN CHECK)</p>
          <h2 className="sd-h2">Light-Editorial Semantic Token Verification</h2>
          <p className="sd-lead">
            Same semantic CSS custom properties toggled via data-theme=&quot;light&quot; with zero
            component rewrites.
          </p>
          <div className="sd-card" style={{ maxWidth: 480 }}>
            <h3 className="sd-card-title">Precision Engineering</h3>
            <p className="sd-card-body">
              Verifies rendered light-surface contrast for text, muted captions, and primary CTA.
            </p>
            <div>
              <span className="sd-btn sd-btn-primary">Start a Project</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
