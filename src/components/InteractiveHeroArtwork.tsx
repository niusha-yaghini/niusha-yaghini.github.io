"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import styles from "./InteractiveHeroArtwork.module.css";

// Maximum travel in pixels at the artwork's full width, rotation in degrees.
const parallax = {
  fullWidth: 540,
  field: { x: 3, y: 2.5 },
  orbits: { x: 7, y: 5.5 },
  surface: { x: 13, y: 10, rotation: 1.25 },
  spring: { stiffness: 175, damping: 24, mass: 0.85, restDelta: 0.001 },
};

const pointerQuery =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function InteractiveHeroArtwork({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const x = useSpring(0, parallax.spring);
  const y = useSpring(0, parallax.spring);

  function offset(layer: { x: number; y: number }) {
    const dx = x.get() * layer.x;
    const dy = y.get() * layer.y;
    return dx || dy ? `${dx}px ${dy}px` : "none";
  }

  const field = useTransform(() => offset(parallax.field));
  const orbits = useTransform(() => offset(parallax.orbits));
  const surface = useTransform(() => offset(parallax.surface));
  const rotation = useTransform(() =>
    x.get() ? `${x.get() * parallax.surface.rotation}deg` : "none",
  );

  useEffect(() => {
    const element = frame.current!;
    const media = window.matchMedia(pointerQuery);

    function follow(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      const scale = Math.min(1, bounds.width / parallax.fullWidth);
      x.set((((event.clientX - bounds.left) / bounds.width) * 2 - 1) * scale);
      y.set((((event.clientY - bounds.top) / bounds.height) * 2 - 1) * scale);
    }

    function reset() {
      x.set(0);
      y.set(0);
    }

    function syncInput() {
      element.style.pointerEvents = media.matches ? "auto" : "";
      if (!media.matches) {
        x.jump(0);
        y.jump(0);
      }
    }

    syncInput();
    media.addEventListener("change", syncInput);
    element.addEventListener("pointermove", follow);
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);
    return () => {
      media.removeEventListener("change", syncInput);
      element.removeEventListener("pointermove", follow);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
    };
  }, [x, y]);

  return (
    <motion.div
      ref={frame}
      aria-hidden="true"
      className={`${className} ${styles.frame}`}
      style={
        {
          "--field-offset": field,
          "--orbit-offset": orbits,
          "--surface-offset": surface,
          "--surface-rotation": rotation,
        } as MotionStyle
      }
    >
      {children}
    </motion.div>
  );
}
