"use client";

import * as React from "react";
import Link from "next/link";
import { Users, Briefcase, GraduationCap, ShoppingCart, ArrowRight, CheckCircle2 } from "lucide-react";

export function PlatformFeaturesSection() {
  const features = [
    {
      id: "network",
      icon: Users,
      title: "Doctor & Clinician Network",
      description:
        "Connect with council-verified peers, collaborate on complex clinical cases, share peer-reviewed medical insights, and access secure doctor-to-doctor messaging.",
      linkText: "Explore Network",
      href: "/network",
      badge: "Peer Consults",
      highlight: "NMC & Council Verified",
    },
    {
      id: "jobs",
      icon: Briefcase,
      title: "Healthcare Careers & Jobs",
      description:
        "Discover verified hospital job vacancies, locum tenens, specialty fellowships, and consultant openings. Connect directly with vetted hospital HRs.",
      linkText: "Find Hospital Jobs",
      href: "/opportunities/jobs",
      badge: "Direct Hiring",
      highlight: "Zero Agency Commissions",
    },
    {
      id: "learning",
      icon: GraduationCap,
      title: "CME & Clinical Learning",
      description:
        "Access accredited Continuing Medical Education (CME) courses, surgical masterclasses, clinical case walkthroughs, and verified certificates to upskill.",
      linkText: "Browse CME Courses",
      href: "/learn",
      badge: "Accredited CME",
      highlight: "Statutory Credit Certificates",
    },
    {
      id: "marketplace",
      icon: ShoppingCart,
      title: "B2B Medical Marketplace",
      description:
        "Procure certified hospital diagnostic equipment, clinical consumables, ICU essentials, and surgical instruments directly from authenticated manufacturers.",
      linkText: "View Med Marketplace",
      href: "/marketplace",
      badge: "OEM Verified",
      highlight: "Certified Clinical Supply",
    },
  ];

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden py-16 sm:py-24 border-b border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-[#0c1829]"
    >
      {/* Background Graphic Layer - Doctor holding digital tablet */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/features-bg.jpg"
          alt="Healthcare Platform Background"
          className="w-full h-full object-cover object-center pointer-events-none select-none opacity-40 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-slate-50 dark:from-[#0c1829]/95 dark:via-[#0c1829]/90 dark:to-[#0c1829] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold text-[#0c2b4e] dark:text-teal-300 bg-white dark:bg-slate-800/90 px-3 py-1 rounded-full mb-3.5 inline-block border border-slate-200 dark:border-slate-700 shadow-2xs">
            Comprehensive Medical Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0c2b4e] dark:text-white tracking-tight text-balance">
            Everything You Need. All in One Platform.
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Eliminate fragmented WhatsApp medical groups, unverified job portals, and unauthorized vendor lists. MGN delivers the complete authenticated infrastructure for modern healthcare.
          </p>
        </div>

        {/* 4 Pillars Grid with Quiet, High-Craft Surfaces */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#161b22] hover:border-slate-300 dark:hover:border-slate-700 p-6 sm:p-7 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-colors group text-left relative"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="size-11 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800/80 text-[#0c2b4e] dark:text-teal-400 border border-slate-200/50 dark:border-slate-700/60 shadow-2xs">
                      <Icon className="size-5.5 stroke-[1.8]" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200/50 dark:border-slate-700/50">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-[#0c2b4e] dark:text-white group-hover:text-[#168B78] dark:group-hover:text-teal-400 transition-colors pt-1">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 dark:border-slate-800 mt-6 space-y-3">
                  <div className="text-[11px] font-medium text-[#16804d] dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 shrink-0" />
                    <span>{item.highlight}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0c2b4e] dark:text-teal-400 group-hover:gap-2 transition-all">
                    <span>{item.linkText}</span>
                    <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
