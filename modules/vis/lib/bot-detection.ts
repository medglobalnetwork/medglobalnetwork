/**
 * Visitor Intelligence System (VIS) — Bot & Anomaly Detection
 * @module modules/vis/lib/bot-detection
 */

import { BotAssessment, BotClassification } from "../types";

// Legitimate Search Engine Crawlers
const SEARCH_ENGINE_BOTS = [
  "googlebot",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "sogou",
  "exabot",
  "facebookexternalhit",
  "linkedinbot",
  "twitterbot",
  "applebot",
];

// Aggressive Scrapers & Headless Tools
const AUTOMATION_SIGNATURES = [
  "headlesschrome",
  "puppeteer",
  "playwright",
  "selenium",
  "phantomjs",
  "nightmare",
  "python-requests",
  "curl",
  "wget",
  "aiohttp",
  "scrapy",
  "httpclient",
  "postmanruntime",
  "insomnia",
  "go-http-client",
  "axios",
];

export interface ClientTelemetrySignals {
  webdriver?: boolean;
  screen?: string;
  viewport?: string;
  hasTouch?: boolean;
  hardwareConcurrency?: number;
  languagesCount?: number;
  canvasHash?: string;
}

/**
 * Assesses whether a visitor is an automated bot or a genuine human clinician.
 */
export function assessBot(
  userAgent: string,
  signals?: ClientTelemetrySignals,
  ipAsn?: string
): BotAssessment {
  const ua = (userAgent || "").toLowerCase();
  const reasons: string[] = [];
  let botScore = 0;
  let classification: BotClassification = "LIKELY_HUMAN";

  // 1. Search Engine Crawlers check
  for (const bot of SEARCH_ENGINE_BOTS) {
    if (ua.includes(bot)) {
      reasons.push(`Known search engine crawler: ${bot}`);
      return {
        isBot: true,
        botScore: 100,
        classification: "SEARCH_ENGINE",
        reasons,
      };
    }
  }

  // 2. Headless & Automation User Agent check
  for (const tool of AUTOMATION_SIGNATURES) {
    if (ua.includes(tool)) {
      reasons.push(`Automation tool / scraper signature detected: ${tool}`);
      botScore += 80;
      classification = "AUTOMATION_TOOL";
    }
  }

  // 3. Client-side WebDriver flag
  if (signals?.webdriver === true) {
    reasons.push("navigator.webdriver is set to true");
    botScore += 70;
    classification = "HEADLESS_BROWSER";
  }

  // 4. Abnormal Screen Dimensions (common in containerized scrapers)
  if (signals?.screen) {
    if (signals.screen === "0x0" || signals.screen === "800x600" && !signals.hasTouch) {
      reasons.push(`Suspicious screen resolution: ${signals.screen}`);
      botScore += 30;
    }
  }

  // 5. Hardware concurrency anomaly
  if (signals?.hardwareConcurrency !== undefined && signals.hardwareConcurrency === 0) {
    reasons.push("Hardware concurrency reports 0 cores");
    botScore += 25;
  }

  // 6. Datacenter / Cloud Hosting IP ASN heuristic
  const asn = (ipAsn || "").toLowerCase();
  if (
    asn.includes("amazon") ||
    asn.includes("aws") ||
    asn.includes("google cloud") ||
    asn.includes("digitalocean") ||
    asn.includes("linode") ||
    asn.includes("ovh") ||
    asn.includes("hetzner")
  ) {
    reasons.push(`Datacenter hosting ASN: ${ipAsn}`);
    botScore += 35;
    if (classification === "LIKELY_HUMAN") {
      classification = "DATACENTER_PROXY";
    }
  }

  // Final score clamping
  botScore = Math.min(100, Math.max(0, botScore));

  if (botScore >= 60) {
    return {
      isBot: true,
      botScore,
      classification: classification === "LIKELY_HUMAN" ? "SUSPICIOUS" : classification,
      reasons,
    };
  }

  if (botScore <= 15) {
    return {
      isBot: false,
      botScore,
      classification: "VERIFIED_HUMAN",
      reasons: reasons.length ? reasons : ["Normal browser attributes and human telemetry"],
    };
  }

  return {
    isBot: false,
    botScore,
    classification: "LIKELY_HUMAN",
    reasons,
  };
}
