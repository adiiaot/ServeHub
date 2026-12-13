"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** A thin public-page reading indicator that reinforces scroll position. */
export function ScrollProgress() {
  const pathname = usePathname() ?? "";
  const barRef = useRef<HTMLSpanElement>(null);
  const isWorkspace = /^\/(customer|provider|admin)(\/|$)/.test(pathname);

  useEffect(() => {
    if (isWorkspace) return;
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isWorkspace, pathname]);

  if (isWorkspace) return null;

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={barRef} />
    </div>
  );
}
