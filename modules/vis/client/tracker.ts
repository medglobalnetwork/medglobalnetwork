/**
 * Client-Side Lightweight Telemetry & Behavioral Tracker
 * @module modules/vis/client/tracker
 */

import { VisEvent, VisBeaconPayload, VisEventType } from "../types";

class VisClientTracker {
  private visitorId: string = "";
  private sessionId: string = "";
  private eventBuffer: Omit<VisEvent, "eventId" | "sessionId" | "visitorId">[] = [];
  private activeDwellSeconds: number = 0;
  private dwellInterval: any = null;
  private maxScrollPct: number = 0;
  private scrollMilestonesReported = new Set<number>();
  private lastClicks: { time: number; x: number; y: number; target: string }[] = [];
  private isInitialized: boolean = false;
  private flushTimer: any = null;

  public init() {
    if (typeof window === "undefined" || this.isInitialized) return;
    this.isInitialized = true;

    this.visitorId = this.getOrCreateVisitorId();
    this.sessionId = this.getOrCreateSessionId();

    this.setupDwellTimer();
    this.setupScrollListener();
    this.setupClickListener();
    this.setupExitIntentListener();
    this.setupLifecycleFlush();

    // Start periodic background flush every 20 seconds
    this.flushTimer = setInterval(() => {
      this.flush();
    }, 20000);

    // Initial pageview
    this.trackPageView(window.location.pathname, document.title);
  }

  public trackPageView(path: string, title: string) {
    if (typeof window === "undefined") return;
    this.scrollMilestonesReported.clear();
    this.maxScrollPct = 0;

    this.pushEvent({
      eventType: "PAGE_VIEW",
      pagePath: path,
      pageTitle: title,
      referrer: document.referrer || undefined,
      timestamp: Date.now(),
    });
  }

  public trackRouteChange(path: string, title: string) {
    if (typeof window === "undefined") return;
    this.scrollMilestonesReported.clear();
    this.maxScrollPct = 0;

    this.pushEvent({
      eventType: "ROUTE_CHANGE",
      pagePath: path,
      pageTitle: title,
      timestamp: Date.now(),
    });
  }

  public trackConversion(name: string, metadata?: Record<string, any>) {
    this.pushEvent({
      eventType: "CONVERSION",
      pagePath: window.location.pathname,
      pageTitle: document.title,
      metadata: { conversionName: name, ...metadata },
      timestamp: Date.now(),
    });
    this.flush();
  }

  private pushEvent(evt: Omit<VisEvent, "eventId" | "sessionId" | "visitorId">) {
    this.eventBuffer.push(evt);
    if (this.eventBuffer.length >= 10) {
      this.flush();
    }
  }

  public flush() {
    if (typeof window === "undefined" || this.eventBuffer.length === 0) return;

    const eventsToSend = [...this.eventBuffer];
    this.eventBuffer = [];

    const payload: VisBeaconPayload = {
      visitorId: this.visitorId,
      sessionId: this.sessionId,
      fingerprint: {
        hash: this.visitorId,
        canvasHash: this.getCanvasHash(),
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
        language: navigator.language || "en-US",
        hardwareConcurrency: navigator.hardwareConcurrency,
      },
      device: {
        type: window.innerWidth < 768 ? "mobile" : window.innerWidth < 1024 ? "tablet" : "desktop",
        os: this.detectOS(),
        browser: this.detectBrowser(),
        screen: `${window.screen.width}x${window.screen.height}`,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        language: navigator.language || "en",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
        connectionType: (navigator as any)?.connection?.effectiveType,
      },
      events: eventsToSend,
      sessionMeta: {
        entryPage: window.location.pathname,
        referrer: document.referrer || undefined,
        utmSource: this.getUtm("utm_source"),
        utmMedium: this.getUtm("utm_medium"),
        utmCampaign: this.getUtm("utm_campaign"),
        utmContent: this.getUtm("utm_content"),
        activeDwellSeconds: this.activeDwellSeconds,
        maxScrollPct: this.maxScrollPct,
      },
    };

    const data = JSON.stringify(payload);

    if (navigator.sendBeacon) {
      try {
        const blob = new Blob([data], { type: "application/json" });
        navigator.sendBeacon("/api/vis/ingest", blob);
        return;
      } catch {}
    }

    fetch("/api/vis/ingest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: data,
      keepalive: true,
    }).catch(() => {});
  }

  // --- Behavioral Listeners ---

  private setupDwellTimer() {
    this.dwellInterval = setInterval(() => {
      if (document.visibilityState === "visible" && document.hasFocus()) {
        this.activeDwellSeconds += 1;
      }
    }, 1000);
  }

  private setupScrollListener() {
    let scrollTimeout: any = null;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(() => {
          scrollTimeout = null;
          const h = document.documentElement;
          const b = document.body;
          const st = "scrollTop" in h ? h.scrollTop : b.scrollTop;
          const sh = "scrollHeight" in h ? h.scrollHeight : b.scrollHeight;
          const ch = h.clientHeight;
          const pct = Math.min(100, Math.round((st / (sh - ch || 1)) * 100));

          if (pct > this.maxScrollPct) this.maxScrollPct = pct;

          const milestones = [25, 50, 75, 90, 100];
          for (const m of milestones) {
            if (pct >= m && !this.scrollMilestonesReported.has(m)) {
              this.scrollMilestonesReported.add(m);
              this.pushEvent({
                eventType: "SCROLL_DEPTH",
                pagePath: window.location.pathname,
                pageTitle: document.title,
                scrollPct: m,
                timestamp: Date.now(),
              });
            }
          }
        }, 300);
      },
      { passive: true }
    );
  }

  private setupClickListener() {
    window.addEventListener(
      "click",
      (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const selector = this.getSimpleSelector(target);
        const now = Date.now();

        // 1. Rage Click Detection (3+ rapid clicks in 500ms on same spot)
        this.lastClicks.push({ time: now, x: e.clientX, y: e.clientY, target: selector });
        this.lastClicks = this.lastClicks.filter((c) => now - c.time <= 500);

        if (this.lastClicks.length >= 3) {
          const first = this.lastClicks[0];
          const dist = Math.hypot(e.clientX - first.x, e.clientY - first.y);
          if (dist < 35) {
            this.pushEvent({
              eventType: "RAGE_CLICK",
              pagePath: window.location.pathname,
              pageTitle: document.title,
              targetSelector: selector,
              metadata: { x: e.clientX, y: e.clientY },
              timestamp: now,
            });
            this.lastClicks = [];
            return;
          }
        }

        // 2. Dead Click Detection (click on non-interactive element)
        const isInteractive =
          target.closest("button") ||
          target.closest("a") ||
          target.closest("input") ||
          target.closest("select") ||
          target.closest("textarea") ||
          target.closest("[role='button']") ||
          target.closest("[tabindex]");

        if (!isInteractive && target.tagName !== "BODY" && target.tagName !== "HTML") {
          // If no navigation happens in 600ms, mark dead click
          const initialHref = window.location.href;
          setTimeout(() => {
            if (window.location.href === initialHref) {
              this.pushEvent({
                eventType: "DEAD_CLICK",
                pagePath: window.location.pathname,
                pageTitle: document.title,
                targetSelector: selector,
                timestamp: now,
              });
            }
          }, 600);
        }
      },
      { passive: true }
    );
  }

  private setupExitIntentListener() {
    let triggered = false;
    document.addEventListener("mouseleave", (e: MouseEvent) => {
      if (e.clientY <= 5 && !triggered) {
        triggered = true;
        this.pushEvent({
          eventType: "EXIT_INTENT",
          pagePath: window.location.pathname,
          pageTitle: document.title,
          timestamp: Date.now(),
        });
      }
    });
  }

  private setupLifecycleFlush() {
    window.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        this.flush();
      }
    });
    window.addEventListener("pagehide", () => {
      this.flush();
    });
  }

  // --- Utilities ---

  private getSimpleSelector(el: HTMLElement | null): string {
    if (!el) return "unknown";
    if (el.id) return `#${el.id}`;
    const tag = el.tagName.toLowerCase();
    const className = el.className && typeof el.className === "string" ? `.${el.className.split(" ")[0]}` : "";
    return `${tag}${className}`.slice(0, 50);
  }

  private getOrCreateVisitorId(): string {
    try {
      let id = localStorage.getItem("mgn_vis_id");
      if (!id) {
        id = `vis_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("mgn_vis_id", id);
      }
      return id;
    } catch {
      return `vis_${Date.now()}_fallback`;
    }
  }

  private getOrCreateSessionId(): string {
    try {
      let id = sessionStorage.getItem("mgn_vis_sess");
      if (!id) {
        id = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        sessionStorage.setItem("mgn_vis_sess", id);
      }
      return id;
    } catch {
      return `sess_${Date.now()}_fallback`;
    }
  }

  private getUtm(param: string): string | undefined {
    try {
      const url = new URL(window.location.href);
      return url.searchParams.get(param) || undefined;
    } catch {
      return undefined;
    }
  }

  private getCanvasHash(): string {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (!ctx) return "nocanvas";
      ctx.textBaseline = "top";
      ctx.font = "12px sans-serif";
      ctx.fillText("MGN", 2, 2);
      return canvas.toDataURL().slice(-16);
    } catch {
      return "canvas_err";
    }
  }

  private detectOS(): string {
    const ua = navigator.userAgent;
    if (ua.includes("Win")) return "Windows";
    if (ua.includes("Mac")) return "macOS";
    if (ua.includes("Linux")) return "Linux";
    if (ua.includes("Android")) return "Android";
    if (ua.includes("iPhone") || ua.includes("iPad")) return "iOS";
    return "Unknown";
  }

  private detectBrowser(): string {
    const ua = navigator.userAgent;
    if (ua.includes("Chrome") && !ua.includes("Edg")) return "Chrome";
    if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
    if (ua.includes("Firefox")) return "Firefox";
    if (ua.includes("Edg")) return "Edge";
    return "Other";
  }
}

export const visTracker = new VisClientTracker();
