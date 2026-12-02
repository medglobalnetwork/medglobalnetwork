"use client";

import * as React from "react";
import {
  CheckCircle2,
  Smartphone,
  Download,
  ArrowRight,
  ShieldCheck,
  Activity,
  WifiOff,
  Briefcase,
} from "lucide-react";

export function MobileAppSection() {
  const [pwaInstalled, setPwaInstalled] = React.useState(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setPwaInstalled(Boolean(isStandalone));
    }
  }, []);

  const handleInstallClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("mgn-trigger-install"));
    }
  };

  return (
    <section
      id="mobile-app"
      className="relative isolate overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-[#f8fbff] via-white to-slate-50/60 dark:from-[#0b0f17] dark:via-[#0c1829] dark:to-[#0b0f17] border-b border-slate-200/60 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* ═══════════════════════════════════════════════
              LEFT COLUMN: REALISTIC FIGMA SMARTPHONE MOCKUP
              ═══════════════════════════════════════════════ */}
          <div className="lg:col-span-6 relative flex items-center justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[210px] xs:max-w-[230px] sm:max-w-[320px] md:max-w-[340px]">
              {/* Realistic Phone Frame Container */}
              <div className="relative w-full aspect-[300/605] drop-shadow-[0_20px_30px_rgba(16,45,69,0.18)] sm:drop-shadow-[0_25px_35px_rgba(16,45,69,0.22)] dark:drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]">
                {/* Physical Phone Chassis Asset from Figma */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/phone-chassis.png?v=3"
                  alt="Realistic Smartphone Mockup"
                  className="absolute inset-0 size-full pointer-events-none select-none z-20 object-contain"
                />

                {/* Dynamic Island Pill with Camera Sensor */}
                <div className="absolute top-[12px] sm:top-[17px] left-1/2 -translate-x-1/2 w-[48px] sm:w-[68px] h-[13px] sm:h-[18px] bg-black rounded-full z-30 pointer-events-none flex items-center justify-end pr-1.5 sm:pr-2.5">
                  <div className="size-1.5 sm:size-2 rounded-full bg-[#181818] border border-[#282828] flex items-center justify-center">
                    <div className="size-1 rounded-full bg-[#168B78]/70" />
                  </div>
                </div>

                {/* Inner Screen: Actual App Interface Screenshot */}
                <div className="absolute top-[6px] bottom-[6px] left-[7px] right-[7px] sm:top-[8px] sm:bottom-[8px] sm:left-[9px] sm:right-[9px] rounded-[24px] sm:rounded-[36px] overflow-hidden bg-white dark:bg-slate-900 z-10 select-none">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/app-mockup-screen.png?v=3"
                    alt="MGN Clinical App Interface"
                    className="w-full h-full object-cover object-top select-none pointer-events-none"
                  />
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div className="hidden sm:flex absolute -top-4 -right-8 p-3 rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200/90 dark:border-slate-700 shadow-md items-center gap-2.5 z-30">
                <div className="size-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-[#16804d] dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200/50 dark:border-emerald-900/50">
                  <ShieldCheck className="size-5 stroke-[1.8]" />
                </div>
                <div className="text-left text-xs">
                  <div className="font-bold text-[#0c2b4e] dark:text-white">Statutory Council Verified</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">Zero Impersonation Guaranteed</div>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════
              RIGHT COLUMN: CLINICAL MOBILITY COPY & ACTIONS
              ═══════════════════════════════════════════════ */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left order-1 lg:order-2">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-900/40 px-3.5 py-1 text-xs font-semibold text-[#0c2b4e] dark:text-teal-300 shadow-2xs">
              <Smartphone className="size-3.5 text-[#168B78] dark:text-teal-400" />
              <span>Clinical Mobility Suite</span>
            </div>

            {/* Main Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0c2b4e] dark:text-white leading-[1.15] tracking-tight text-balance">
              Take MGN Wherever Your Rounds Take You.
            </h2>

            {/* Subheading */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Engineered for clinicians on duty, emergency ICU consultants, and medical students. Access council-verified second opinions, urgent hospital shifts, and accredited CME masterclasses directly from your smartphone.
            </p>

            {/* 3 Core Value Props */}
            <div className="space-y-3.5 text-left pt-1">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200/80 dark:border-slate-800 shadow-2xs">
                <div className="size-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0c2b4e] dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/50 dark:border-slate-700/50">
                  <Activity className="size-4 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold font-heading text-[#0c2b4e] dark:text-white">
                    Emergency Clinical Consultations
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    Discuss critical ECGs, radiological scans, and complex cases with verified specialist peers securely.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200/80 dark:border-slate-800 shadow-2xs">
                <div className="size-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#16804d] dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/50 dark:border-slate-700/50">
                  <Briefcase className="size-4 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold font-heading text-[#0c2b4e] dark:text-white">
                    High-Priority Hospital Locum Openings
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    Receive instant push alerts for verified hospital vacancies and locum shifts with zero agency cuts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#161b22] border border-slate-200/80 dark:border-slate-800 shadow-2xs">
                <div className="size-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0d9488] dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/50 dark:border-slate-700/50">
                  <WifiOff className="size-4 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold font-heading text-[#0c2b4e] dark:text-white">
                    Zero-Interruption Offline Architecture
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    Continue reviewing clinical protocols, drug guides, and case notes even in hospital basement ICUs with zero cellular reception.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons: Direct PWA Install + Web Portal */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#102D45] hover:bg-[#0c2438] text-white px-6 py-3.5 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Download className="size-4 text-teal-400" />
                <span>{pwaInstalled ? "Launch MGN App" : "Install MGN App"}</span>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-semibold">
                  PWA
                </span>
              </button>

              <a
                href="/signup"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161b22] text-[#102D45] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 px-5 py-3.5 text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer"
              >
                <span>Open Web Portal</span>
                <ArrowRight className="size-4 text-[#168B78]" />
              </a>
            </div>

            {/* Trust Checklist Footer */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-[#16804d] dark:text-emerald-400 flex-wrap">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" />
                <span>iOS &amp; Android Ready</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" />
                <span>Biometric Authentication</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" />
                <span>Full Hardware Offline Cache</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
