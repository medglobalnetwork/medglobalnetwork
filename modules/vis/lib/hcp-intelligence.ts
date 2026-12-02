/**
 * Healthcare Professional (HCP) & Account-Based Intelligence
 * @module modules/vis/lib/hcp-intelligence
 */

import { HcpProfile, OrgType, DetectedRole, IntentStage, VisEvent } from "../types";

// Known Indian & Global Healthcare Institutions & Academic Medical Centers
interface InstitutionalSignature {
  name: string;
  type: OrgType;
  primarySpecialty: string;
  ipPrefixes?: string[];
  domains?: string[];
}

const KNOWN_INSTITUTIONS: InstitutionalSignature[] = [
  {
    name: "All India Institute of Medical Sciences (AIIMS)",
    type: "MEDICAL_COLLEGE",
    primarySpecialty: "Multi-Specialty & Tertiary Care",
    domains: ["aiims.edu", "aiims.ac.in"],
  },
  {
    name: "Apollo Hospitals Enterprise",
    type: "HOSPITAL",
    primarySpecialty: "Cardiology & Oncology",
    domains: ["apollohospitals.com", "apollo247.com"],
  },
  {
    name: "Max Healthcare Institute",
    type: "HOSPITAL",
    primarySpecialty: "Oncology & Neurosciences",
    domains: ["maxhealthcare.in"],
  },
  {
    name: "Fortis Healthcare",
    type: "HOSPITAL",
    primarySpecialty: "Cardiac Sciences & Orthopedics",
    domains: ["fortishealthcare.com"],
  },
  {
    name: "Manipal Hospitals",
    type: "HOSPITAL",
    primarySpecialty: "Organ Transplant & Critical Care",
    domains: ["manipalhospitals.com"],
  },
  {
    name: "Post Graduate Institute of Medical Education & Research (PGIMER)",
    type: "MEDICAL_COLLEGE",
    primarySpecialty: "Medical Research & Super-Specialty",
    domains: ["pgimer.edu.in"],
  },
  {
    name: "Christian Medical College (CMC) Vellore",
    type: "MEDICAL_COLLEGE",
    primarySpecialty: "Clinical Hematology & Medicine",
    domains: ["cmch-vellore.edu"],
  },
  {
    name: "Tata Memorial Centre (TMC) / ACTREC",
    type: "RESEARCH_INSTITUTE",
    primarySpecialty: "Surgical & Medical Oncology",
    domains: ["tmc.gov.in", "actrec.gov.in"],
  },
  {
    name: "Narayana Health",
    type: "HOSPITAL",
    primarySpecialty: "Cardiac Surgery & Pediatric Cardiology",
    domains: ["narayanahealth.org"],
  },
  {
    name: "National Health Service (NHS)",
    type: "HOSPITAL",
    primarySpecialty: "Primary Care & Acute Medicine",
    domains: ["nhs.uk", "nhs.net"],
  },
  {
    name: "Mayo Clinic",
    type: "RESEARCH_INSTITUTE",
    primarySpecialty: "Clinical Research & Complex Care",
    domains: ["mayoclinic.org"],
  },
];

// Specialty keyword map for URL and event analysis
const SPECIALTY_KEYWORDS: Record<string, string[]> = {
  Cardiology: ["cardio", "heart", "ecg", "angioplasty", "stent", "infarction", "arrhythmia"],
  Oncology: ["onco", "cancer", "tumor", "chemo", "radiation", "biopsy", "neoplasm"],
  Orthopedics: ["ortho", "joint", "arthro", "fracture", "spine", "bone", "ligament"],
  Neurology: ["neuro", "brain", "stroke", "epilepsy", "cranial", "synapse"],
  Radiology: ["radio", "mri", "ct-scan", "x-ray", "ultrasound", "imaging"],
  Pediatrics: ["pediatric", "child", "infant", "neonatal", "nicu"],
  "Emergency Medicine": ["emergency", "trauma", "critical-care", "icu", "resuscitation"],
  Dermatology: ["derma", "skin", "eczema", "psoriasis", "melanoma"],
  "Public Health": ["camp", "screening", "community", "epidemiology", "vaccine"],
};

/**
 * Resolves hospital or medical institution from referrer, IP headers, or email domain.
 */
export function resolveInstitution(
  referrerDomain?: string,
  ipOrg?: string,
  userEmail?: string
): { name?: string; type: OrgType; primarySpecialty?: string } {
  const ref = (referrerDomain || "").toLowerCase();
  const org = (ipOrg || "").toLowerCase();
  const emailDomain = userEmail?.split("@")[1]?.toLowerCase() || "";

  for (const inst of KNOWN_INSTITUTIONS) {
    if (inst.domains?.some((d) => ref.includes(d) || emailDomain.endsWith(d))) {
      return { name: inst.name, type: inst.type, primarySpecialty: inst.primarySpecialty };
    }
    if (org && org.includes(inst.name.toLowerCase().split(" ")[0])) {
      return { name: inst.name, type: inst.type, primarySpecialty: inst.primarySpecialty };
    }
  }

  // Heuristic pattern matching for generic health orgs
  if (ref.includes("hospital") || org.includes("hospital")) {
    return {
      name: org ? cleanOrgName(org) : "Regional Hospital Network",
      type: "HOSPITAL",
      primarySpecialty: "General Healthcare Services",
    };
  }
  if (ref.includes("medical") || ref.includes(".edu") || org.includes("college") || org.includes("university")) {
    return {
      name: org ? cleanOrgName(org) : "Medical College & Teaching Hospital",
      type: "MEDICAL_COLLEGE",
      primarySpecialty: "Medical Education & Training",
    };
  }

  return { type: "UNKNOWN" };
}

function cleanOrgName(raw: string): string {
  return raw
    .replace(/\b(ltd|inc|corp|pvt|co|llc)\b/gi, "")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Extracts clinical specialty interests from a visitor's visited pages & event stream.
 */
export function extractSpecialties(events: Partial<VisEvent>[]): string[] {
  const detected = new Map<string, number>();

  for (const evt of events) {
    const text = `${evt.pagePath || ""} ${evt.pageTitle || ""} ${JSON.stringify(evt.metadata || {})}`.toLowerCase();

    for (const [specialty, keywords] of Object.entries(SPECIALTY_KEYWORDS)) {
      for (const kw of keywords) {
        if (text.includes(kw)) {
          detected.set(specialty, (detected.get(specialty) || 0) + 1);
          break;
        }
      }
    }
  }

  return Array.from(detected.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([spec]) => spec);
}

/**
 * Evaluates the likely professional role of the visitor based on user flow.
 */
export function inferRole(events: Partial<VisEvent>[], institutionType?: OrgType): DetectedRole {
  let cmeScore = 0;
  let jobApplicantScore = 0;
  let recruiterScore = 0;
  let researchScore = 0;
  let campScore = 0;

  for (const evt of events) {
    const path = (evt.pagePath || "").toLowerCase();
    if (path.includes("/learn") || path.includes("/course") || path.includes("/cme")) cmeScore += 2;
    if (path.includes("/opportunities/post") || path.includes("/admin/opportunities")) recruiterScore += 3;
    if (path.includes("/opportunities") || path.includes("/jobs")) jobApplicantScore += 2;
    if (path.includes("/research") || path.includes("/trials")) researchScore += 3;
    if (path.includes("/camps")) campScore += 2;
  }

  if (recruiterScore >= 3) return "RECRUITER";
  if (researchScore >= 3) return "SURGEON"; // Often leading trials
  if (cmeScore >= 3) return institutionType === "MEDICAL_COLLEGE" ? "RESIDENT" : "DOCTOR";
  if (jobApplicantScore >= 3) return "DOCTOR";
  if (campScore >= 3) return "HEALTHCARE_STAFF";

  return "GENERAL";
}

/**
 * Computes a 0–100 Lead Intent Score for the visitor.
 */
export function computeLeadScore(
  events: Partial<VisEvent>[],
  activeDwellSeconds: number,
  maxScrollPct: number,
  institutionType?: OrgType,
  totalSessions: number = 1
): { score: number; stage: IntentStage; isHighValue: boolean } {
  let score = 20; // baseline for visiting

  // Dwell depth
  if (activeDwellSeconds > 45) score += 10;
  if (activeDwellSeconds > 120) score += 15;
  if (activeDwellSeconds > 300) score += 10;

  // Scroll engagement
  if (maxScrollPct >= 50) score += 10;
  if (maxScrollPct >= 80) score += 10;

  // Returning visitor bonus
  if (totalSessions > 1) score += 10;
  if (totalSessions >= 3) score += 10;

  // Institutional firmographic bonus
  if (institutionType && institutionType !== "UNKNOWN") {
    score += 15;
  }

  // High-intent conversion actions
  for (const evt of events) {
    const path = (evt.pagePath || "").toLowerCase();
    const type = evt.eventType;

    if (type === "CONVERSION" || path.includes("/pricing") || path.includes("/contact")) {
      score += 20;
    }
    if (path.includes("/apply") || path.includes("/enroll") || path.includes("/verify")) {
      score += 15;
    }
  }

  // Cap score at 100
  const finalScore = Math.min(100, Math.max(0, score));

  // Determine funnel stage
  let stage: IntentStage = "AWARENESS";
  if (finalScore >= 80) {
    stage = "READY_TO_CONVERT";
  } else if (finalScore >= 60) {
    stage = "EVALUATING_CME";
  } else if (finalScore >= 40) {
    stage = "COMMUNITY_ENGAGED";
  }

  return {
    score: finalScore,
    stage,
    isHighValue: finalScore >= 65,
  };
}

/**
 * Synthesizes a complete HCP profile for a visitor.
 */
export function buildHcpProfile(
  events: Partial<VisEvent>[],
  activeDwellSeconds: number,
  maxScrollPct: number,
  referrerDomain?: string,
  ipOrg?: string,
  userEmail?: string,
  totalSessions: number = 1
): HcpProfile {
  const inst = resolveInstitution(referrerDomain, ipOrg, userEmail);
  const specialties = extractSpecialties(events);
  const detectedRole = inferRole(events, inst.type);
  const { score, stage, isHighValue } = computeLeadScore(
    events,
    activeDwellSeconds,
    maxScrollPct,
    inst.type,
    totalSessions
  );

  return {
    organizationName: inst.name,
    orgType: inst.type,
    detectedRole,
    specialties: specialties.length ? specialties : [inst.primarySpecialty || "General Medicine"],
    intentScore: score,
    intentStage: stage,
    isHighValueLead: isHighValue,
  };
}
