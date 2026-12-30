"use client";
import { MotionConfig, useReducedMotion } from "motion/react";
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user" skipAnimations={!!reduced}>
      <div className="page-enter">{children}</div>
    </MotionConfig>
  );
}
