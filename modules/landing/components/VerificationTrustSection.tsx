"use client";

import * as React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  FileCheck,
  Award,
  ArrowRight,
  Database,
  Stethoscope,
} from "lucide-react";

interface VerificationTrustSectionProps {
  onOpenAuth?: (mode?: "signin" | "signup") => void;
}

export function VerificationTrustSection({ onOpenAuth }: VerificationTrustSectionProps) {
  const steps = [
    {
      step: "01",
      title: "Submit Clinical Credentials",
      description:
        "Provide your NMC or State Medical Council registration number or verified institutional hospital ID during signup.",
      icon: FileCheck,
      pill: "Instant Intake",
    },
    {
      step: "02",
      title: "Automated Registry Match",
      description:
        "Our engine cross-checks official statutory council databases in real time to validate active practice standing and specialty credentials.",
      icon: Database,
      pill: "Registry Cross-Check",
    },
    {
      step: "03",
      title: "Issue Verified Badge",
      description:
        "Receive your cryptographic tamper-proof MGN Verified Badge, eliminating medical impersonation across the platform.",
      icon: ShieldCheck,
      pill: "Zero Impersonation",
    },
    {
      step: "04",
      title: "Full Ecosystem Access",
      description:
        "Unlock peer case discussions, verified locum openings, accredited CME credits, and B2B hospital procurement.",
      icon: Award,
      pill: "Full Privileges",
    },
  ];

  return (
    <section
      id="verification"
      className="relative isolate overflow-hidden py-16 sm:py-24 bg-[#fafbfc] dark:bg-[#0b0f17] border-b border-slate-200/60 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold text-[#16804d] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full mb-3.5 inline-block border border-emerald-200/70 dark:border-emerald-900/40 shadow-2xs">
            Trust &amp; Credential Integrity
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0c2b4e] dark:text-white tracking-tight text-balance">
            How MGN Guarantees 100% Medical Authenticity
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Unlike unvetted social media groups, MGN is an authenticated clinical network. Every physician, resident, and hospital entity is systematically verified before joining.
          </p>
        </div>

        {/* 4 Sequential Milestones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {steps.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#161b22] p-6 sm:p-7 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between group"
              >
                <div>
                  {/* Header: Step Number & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-semibold font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200/60 dark:border-slate-700/60">
                      Step {item.step}
                    </span>
                    <div className="size-11 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800/80 text-[#0c2b4e] dark:text-teal-400 border border-slate-200/50 dark:border-slate-700/60 shadow-2xs">
                      <IconComponent className="size-5.5 stroke-[1.8]" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-base sm:text-lg font-bold font-heading text-[#0c2b4e] dark:text-white mb-2 leading-snug group-hover:text-[#168B78] dark:group-hover:text-teal-400 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Badge */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-[#16804d] dark:text-emerald-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 shrink-0" />
                    <span>{item.pill}</span>
                  </span>
                  <span className="text-slate-400 dark:text-slate-600 text-xs font-mono">
                    0{idx + 1}/04
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Highlight Box */}
        <div className="mt-12 rounded-2xl bg-[#0c2b4e] text-white p-6 sm:p-8 shadow-md border border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="size-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center text-teal-400 shadow-2xs border border-white/15">
                <Lock className="size-6 stroke-[1.8]" />
              </div>
              <div className="space-y-1 text-left">
                <h4 className="text-base sm:text-lg font-bold font-heading text-white">
                  Statutory Medical Governance &amp; Regulatory Compliance
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                  Your credentials and clinical consultations remain end-to-end protected. Only vetted medical fraternity peers can interact on clinical case threads.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => (onOpenAuth ? onOpenAuth("signup") : (window.location.href = "/signup"))}
              className="shrink-0 w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 text-[#0c2b4e] px-6 py-3.5 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <span>Get Council Verified</span>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
