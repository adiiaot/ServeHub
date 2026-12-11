"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";

type ScrollExperienceProps = Readonly<{
  children: ReactNode;
}>;

/** Installs reduced-motion-aware animation defaults and root-level smooth scrolling. */
export function ScrollExperience({ children }: ScrollExperienceProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          anchors: true,
          smoothWheel: true,
          syncTouch: false,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
