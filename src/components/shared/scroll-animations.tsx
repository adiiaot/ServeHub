"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = "[data-reveal]";
const PENDING_CLASS = "reveal-pending";
const VISIBLE_CLASS = "reveal-visible";
const ANIMATE_CLASS = "reveal-animate";

function revealAll() {
  document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
    element.classList.remove(PENDING_CLASS);
    element.classList.add(VISIBLE_CLASS);
  });
}

/**
 * Adds a scroll-in animation to marked blocks without hiding content in the
 * server output. Only elements below the fold are hidden, and only after the
 * client is interactive.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      revealAll();
      return;
    }

    const observed = new WeakSet<HTMLElement>();
    const queued = new Set<HTMLElement>();
    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.remove(PENDING_CLASS);
          element.classList.add(VISIBLE_CLASS, ANIMATE_CLASS);
          observer.unobserve(element);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" },
    );

    function prepare(element: HTMLElement) {
      if (observed.has(element) || element.classList.contains(VISIBLE_CLASS)) return;
      observed.add(element);

      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      if (element.classList.contains(PENDING_CLASS) || rect.top > viewportHeight) {
        element.classList.add(PENDING_CLASS);
        observer.observe(element);
        return;
      }

      // Content already on screen stays put; only the scroll reveal is added
      // to blocks that the visitor has not reached yet.
      element.classList.add(VISIBLE_CLASS);
    }

    function prepareAll() {
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(prepare);
    }

    function flushQueue() {
      frame = 0;
      queued.forEach(prepare);
      queued.clear();
    }

    function queue(element: HTMLElement) {
      queued.add(element);
      if (!frame) frame = window.requestAnimationFrame(flushQueue);
    }

    prepareAll();

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches(REVEAL_SELECTOR)) queue(node);
          node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(queue);
        }
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const handleMotionChange = () => {
      if (!motionQuery.matches) return;
      observer.disconnect();
      mutationObserver.disconnect();
      revealAll();
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
