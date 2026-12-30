import Image from "next/image";
import { InteractiveHeroArtwork } from "./InteractiveHeroArtwork";

// The orbital paths cross behind and in front of the parametric surface.
export function Manifold({ interactive = false }: { interactive?: boolean }) {
  const Frame = interactive ? InteractiveHeroArtwork : "div";
  return (
    <Frame className="manifold" aria-hidden="true">
      <div className="dot-field" />
      <svg viewBox="0 0 560 440" className="orbits">
        <g stroke="currentColor" fill="none" strokeWidth=".8">
          <ellipse
            cx="282"
            cy="222"
            rx="279"
            ry="92"
            transform="rotate(-23 282 222)"
          />
          <ellipse
            cx="280"
            cy="220"
            rx="234"
            ry="148"
            transform="rotate(32 280 220)"
            strokeDasharray="3 5"
          />
          <path d="M56 98h12m-6-6v12m384 226h12m-6-6v12M333 22h10m-5-5v10M77 382h10m-5-5v10" />
        </g>
      </svg>
      <picture className="surface">
        <source
          media="(max-width: 950px)"
          srcSet="/portfolio/images/brand/manifold-small.webp"
        />
        <Image
          src="/portfolio/images/brand/manifold.webp"
          width={1000}
          height={800}
          alt=""
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <svg viewBox="0 0 560 440" className="orbits">
        <g transform="rotate(-23 282 222)">
          <path
            d="M3 222a279 92 0 0 0 558 0"
            fill="none"
            stroke="currentColor"
            strokeWidth=".85"
          />
          <circle cx="79" cy="285" r="5" fill="var(--color-accent)" />
          <circle cx="530" cy="264" r="6" fill="var(--orbit-sage)" />
          <circle cx="122" cy="147" r="3" fill="var(--orbit-point)" />
        </g>
        <circle cx="444" cy="64" r="4" fill="var(--color-accent)" />
        <circle cx="348" cy="398" r="3" fill="var(--orbit-point)" />
      </svg>
    </Frame>
  );
}
