"use client";

import * as React from "react";
import { Stethoscope, GraduationCap, Building2, Store } from "lucide-react";

export function AudienceSection() {
  const audiences = [
    {
      id: "professionals",
      icon: Stethoscope,
      title: "Healthcare Professionals",
      subtitle: "Doctors, Surgeons, Residents, Nurses, Therapists & Allied Health Experts",
    },
    {
      id: "students",
      icon: GraduationCap,
      title: "Students & Learners",
      subtitle: "MBBS, MD/MS, DNB, Nursing & Allied Health Students Preparing for Practice",
    },
    {
      id: "organizations",
      icon: Building2,
      title: "Hospitals & Institutions",
      subtitle: "Multi-Specialty Hospitals, Clinics, Research Centers & Talent Recruiters",
    },
    {
      id: "businesses",
      icon: Store,
      title: "Medical Businesses",
      subtitle: "Medical Device Suppliers, Diagnostic Manufacturers & Pharma Enterprises",
    },
  ];

  return (
    <section id="audience" className="py-16 sm:py-24 bg-white dark:bg-[#0b0f17] border-b border-slate-200/60 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold text-[#16804d] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full mb-3.5 inline-block border border-emerald-200/60 dark:border-emerald-900/40 shadow-2xs">
            Medical Fraternity Stakeholders
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#0c2b4e] dark:text-white tracking-tight">
            Who Is MGN For?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Empowering every healthcare stakeholder with specialized tools, verified privacy, and clinical focus
          </p>
        </div>

        {/* 4 Audience Cards - Quiet, Elegant Surfaces */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col items-center p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#fafbfc] dark:bg-[#161b22] hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-[#1c2433] transition-colors shadow-2xs"
              >
                {/* Icon Container */}
                <div className="size-16 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-[#0c2b4e] dark:text-teal-400 shadow-2xs flex items-center justify-center mb-5">
                  <Icon className="size-7 stroke-[1.8]" />
                </div>

                <h3 className="text-base sm:text-lg font-bold font-heading text-[#0c2b4e] dark:text-white">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
