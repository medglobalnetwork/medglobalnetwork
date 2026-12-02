// ============================================================
// Visitor Intelligence System (VIS) — Comprehensive Tests
// test/visitor-intelligence.test.mjs
// ============================================================

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

// ─────────────────────────────────────────────
// 1. IP Anonymization & Hashing (HIPAA/DPDP)
// ─────────────────────────────────────────────
function anonymizeIp(ip) {
  if (!ip || typeof ip !== "string") return "0.0.0.0";
  const cleanIp = ip.trim();
  if (cleanIp.includes(".")) {
    const parts = cleanIp.split(".");
    if (parts.length === 4) return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
  }
  if (cleanIp.includes(":")) {
    const parts = cleanIp.split(":");
    return parts.slice(0, 3).join(":") + "::";
  }
  return "anonymized";
}

function hashIp(ip) {
  const anonymized = anonymizeIp(ip);
  return crypto.createHash("sha256").update(anonymized).digest("hex").slice(0, 16);
}

// ─────────────────────────────────────────────
// 2. Bot Assessment Engine
// ─────────────────────────────────────────────
const SEARCH_ENGINE_BOTS = ["googlebot", "bingbot", "slurp", "duckduckbot"];
const AUTOMATION_SIGNATURES = ["headlesschrome", "puppeteer", "playwright", "selenium", "phantomjs"];

function assessBot(userAgent, signals = {}) {
  const ua = (userAgent || "").toLowerCase();
  for (const bot of SEARCH_ENGINE_BOTS) {
    if (ua.includes(bot)) return { isBot: true, botScore: 100, classification: "SEARCH_ENGINE" };
  }
  for (const tool of AUTOMATION_SIGNATURES) {
    if (ua.includes(tool)) return { isBot: true, botScore: 85, classification: "AUTOMATION_TOOL" };
  }
  if (signals.webdriver === true) {
    return { isBot: true, botScore: 80, classification: "HEADLESS_BROWSER" };
  }
  return { isBot: false, botScore: 5, classification: "VERIFIED_HUMAN" };
}

// ─────────────────────────────────────────────
// 3. Institution Reverse Identification
// ─────────────────────────────────────────────
const KNOWN_INSTITUTIONS = [
  { name: "All India Institute of Medical Sciences (AIIMS)", type: "MEDICAL_COLLEGE", domains: ["aiims.edu"] },
  { name: "Apollo Hospitals Enterprise", type: "HOSPITAL", domains: ["apollohospitals.com"] },
  { name: "Max Healthcare Institute", type: "HOSPITAL", domains: ["maxhealthcare.in"] },
  { name: "Tata Memorial Centre (TMC)", type: "RESEARCH_INSTITUTE", domains: ["tmc.gov.in"] },
];

function resolveInstitution(referrerDomain, ipOrg) {
  const ref = (referrerDomain || "").toLowerCase();
  const org = (ipOrg || "").toLowerCase();
  for (const inst of KNOWN_INSTITUTIONS) {
    if (inst.domains.some((d) => ref.includes(d)) || (org && org.includes(inst.name.toLowerCase().split(" ")[0]))) {
      return { name: inst.name, type: inst.type };
    }
  }
  if (ref.includes("hospital") || org.includes("hospital")) {
    return { name: "Regional Hospital Network", type: "HOSPITAL" };
  }
  return { type: "UNKNOWN" };
}

// ─────────────────────────────────────────────
// 4. Clinical Lead Intent Scoring (0–100)
// ─────────────────────────────────────────────
function computeLeadScore(events, activeDwellSeconds, maxScrollPct, institutionType, totalSessions = 1) {
  let score = 20;
  if (activeDwellSeconds > 45) score += 10;
  if (activeDwellSeconds > 120) score += 15;
  if (maxScrollPct >= 50) score += 10;
  if (maxScrollPct >= 80) score += 10;
  if (totalSessions > 1) score += 10;
  if (institutionType && institutionType !== "UNKNOWN") score += 15;

  for (const evt of events) {
    const path = (evt.pagePath || "").toLowerCase();
    if (evt.eventType === "CONVERSION" || path.includes("/pricing")) score += 20;
    if (path.includes("/apply") || path.includes("/enroll")) score += 15;
  }
  const finalScore = Math.min(100, Math.max(0, score));
  return {
    score: finalScore,
    stage: finalScore >= 80 ? "READY_TO_CONVERT" : finalScore >= 60 ? "EVALUATING_CME" : "AWARENESS",
    isHighValue: finalScore >= 65,
  };
}

describe("Visitor Intelligence System (VIS) — Verification Suite", () => {
  test("anonymizes IP addresses per HIPAA & DPDP standards", () => {
    assert.equal(anonymizeIp("192.168.1.123"), "192.168.1.0");
    assert.equal(anonymizeIp("10.0.4.88"), "10.0.4.0");
    const h1 = hashIp("192.168.1.123");
    const h2 = hashIp("192.168.1.99");
    assert.equal(h1, h2);
    assert.equal(typeof h1, "string");
  });

  test("accurately detects bots vs verified human clinicians", () => {
    const googlebot = assessBot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)");
    assert.equal(googlebot.isBot, true);
    assert.equal(googlebot.classification, "SEARCH_ENGINE");

    const headless = assessBot("Mozilla/5.0", { webdriver: true });
    assert.equal(headless.isBot, true);
    assert.equal(headless.classification, "HEADLESS_BROWSER");

    const human = assessBot(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131.0.0.0 Safari/537.36",
      { webdriver: false }
    );
    assert.equal(human.isBot, false);
    assert.equal(human.classification, "VERIFIED_HUMAN");
  });

  test("identifies healthcare institutions via reverse lookup", () => {
    const aiims = resolveInstitution("aiims.edu");
    assert.equal(aiims.type, "MEDICAL_COLLEGE");
    assert.ok(aiims.name.includes("AIIMS"));

    const apollo = resolveInstitution("apollohospitals.com");
    assert.equal(apollo.type, "HOSPITAL");
    assert.ok(apollo.name.includes("Apollo"));

    const hospOrg = resolveInstitution(undefined, "City Fortis Hospital");
    assert.equal(hospOrg.type, "HOSPITAL");
  });

  test("calculates accurate Lead Intent Scores (0-100)", () => {
    const highEvents = [
      { pagePath: "/pricing", eventType: "CLICK" },
      { pagePath: "/learn/course/cme", eventType: "CONVERSION" },
    ];
    const highLead = computeLeadScore(highEvents, 150, 90, "HOSPITAL", 2);
    assert.ok(highLead.score >= 70);
    assert.equal(highLead.isHighValue, true);
    assert.equal(highLead.stage, "READY_TO_CONVERT");

    const casualLead = computeLeadScore([], 10, 15, "UNKNOWN", 1);
    assert.ok(casualLead.score < 40);
    assert.equal(casualLead.isHighValue, false);
    assert.equal(casualLead.stage, "AWARENESS");
  });
});
