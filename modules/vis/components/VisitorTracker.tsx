"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { visTracker } from "../client/tracker";

/**
 * Universal Visitor Intelligence Telemetry Provider
 * Automatically tracks page transitions, dwell times, and interactions across the app.
 */
export function VisitorTracker() {
  const pathname = usePathname();
  const isMounted = useRef(false);

  useEffect(() => {
    // Initialize once on client
    visTracker.init();
  }, []);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    // On subsequent SPA route transitions
    if (pathname) {
      visTracker.trackRouteChange(pathname, typeof document !== "undefined" ? document.title : "");
    }
  }, [pathname]);

  return null;
}
