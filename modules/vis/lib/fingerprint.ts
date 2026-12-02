/**
 * Visitor Intelligence System (VIS) — Fingerprinting & Privacy Hashes
 * @module modules/vis/lib/fingerprint
 */

import crypto from "node:crypto";

/**
 * Anonymizes an IP address by zeroing out the host bits (HIPAA & DPDP compliant).
 * IPv4: zeroes the last octet (192.168.1.123 -> 192.168.1.0).
 * IPv6: zeroes the last 80 bits.
 */
export function anonymizeIp(ip: string): string {
  if (!ip || typeof ip !== "string") return "0.0.0.0";
  const cleanIp = ip.trim();

  // IPv4 check
  if (cleanIp.includes(".")) {
    const parts = cleanIp.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
    }
  }

  // IPv6 check
  if (cleanIp.includes(":")) {
    const parts = cleanIp.split(":");
    return parts.slice(0, 3).join(":") + "::";
  }

  return "anonymized";
}

/**
 * Creates a one-way secure hash of the anonymized IP.
 */
export function hashIp(ip: string): string {
  const anonymized = anonymizeIp(ip);
  return crypto.createHash("sha256").update(anonymized).digest("hex").slice(0, 16);
}

/**
 * Combines high-entropy non-PII hardware and browser attributes to create a stable visitor ID.
 */
export function generateVisitorFingerprint(params: {
  userAgent: string;
  acceptLanguage?: string;
  screen?: string;
  timezone?: string;
  canvasHash?: string;
  ipHash: string;
}): string {
  const seed = [
    params.userAgent,
    params.acceptLanguage || "",
    params.screen || "",
    params.timezone || "",
    params.canvasHash || "",
    params.ipHash,
  ].join("|");

  return "vis_" + crypto.createHash("sha256").update(seed).digest("hex").slice(0, 20);
}
