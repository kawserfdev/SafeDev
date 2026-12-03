/* eslint-disable @next/next/no-img-element */

export function HeroArchitectureVisual() {
  return (
    <figure className="sd-home-visual-frame" data-testid="hero-conceptual-visual">
      <img
        src="/images/hero-architecture-still.svg"
        alt="Conceptual SafeDev system architecture diagram showing Product Interfaces, AI and Typed Integrations, and Cloud and Secure Data Core"
        width={640}
        height={460}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="sd-home-visual-img"
      />
      <figcaption className="sd-home-visual-caption">
        <span className="sd-pill">CONCEPTUAL ARCHITECTURE · REVIEW-ONLY</span>
        <span>Illustrative engineering model (zero client proof implied)</span>
      </figcaption>
    </figure>
  );
}
