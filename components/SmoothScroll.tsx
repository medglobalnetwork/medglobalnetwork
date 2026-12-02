"use client";

import * as React from "react";

export function scrollToTarget(target: string | HTMLElement, offset = -76) {
  if (typeof window === "undefined") return;

  let el: HTMLElement | null = null;
  if (typeof target === "string") {
    const id = target.replace(/^#/, "");
    el = document.getElementById(id);
    if (!el) {
      try {
        el = document.querySelector(target) as HTMLElement | null;
      } catch {
        el = null;
      }
    }
  } else {
    el = target;
  }

  if (el) {
    const y = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) + offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export function SmoothScroll() {
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    // Handle internal anchor clicks with native smooth scroll and navbar offset
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      const targetId = href.slice(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        e.preventDefault();
        scrollToTarget(targetElement, -76);

        if (window.history.pushState) {
          window.history.pushState(null, "", href);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
    };
  }, []);

  return null;
}
