/**
 * Visitor Intelligence System (VIS) — TypeScript Contracts
 * @module modules/vis/types
 */

export type DeviceClass = "desktop" | "mobile" | "tablet";

export interface VisitorDevice {
  type: DeviceClass;
  os: string;
  browser: string;
  screen: string;
  viewport: string;
  language: string;
  timezone: string;
  connectionType?: string;
  hardwareConcurrency?: number;
}

export interface VisitorGeo {
  ipHash: string;
  country: string;
  city: string;
  region: string;
  isp?: string;
  asn?: string;
}

export type OrgType =
  | "HOSPITAL"
  | "MEDICAL_COLLEGE"
  | "RESEARCH_INSTITUTE"
  | "CORPORATE_HEALTHCARE"
  | "CLINIC_CHAIN"
  | "UNKNOWN";

export type DetectedRole =
  | "DOCTOR"
  | "SURGEON"
  | "RESIDENT"
  | "RECRUITER"
  | "STUDENT"
  | "PHARMA_EXEC"
  | "HEALTHCARE_STAFF"
  | "GENERAL";

export type IntentStage =
  | "AWARENESS"
  | "EVALUATING_CME"
  | "CONSIDERING_JOBS"
  | "EXPLORING_CAMP"
  | "COMMUNITY_ENGAGED"
  | "READY_TO_CONVERT";

export interface HcpProfile {
  organizationName?: string;
  orgType: OrgType;
  detectedRole: DetectedRole;
  specialties: string[];
  intentScore: number; // 0 to 100
  intentStage: IntentStage;
  isHighValueLead: boolean;
  notes?: string;
}

export type BotClassification =
  | "SEARCH_ENGINE"
  | "HEADLESS_BROWSER"
  | "AUTOMATION_TOOL"
  | "DATACENTER_PROXY"
  | "VERIFIED_HUMAN"
  | "LIKELY_HUMAN"
  | "SUSPICIOUS";

export interface BotAssessment {
  isBot: boolean;
  botScore: number; // 0 (definitely human) to 100 (definitely bot)
  classification: BotClassification;
  reasons: string[];
}

export type VisEventType =
  | "PAGE_VIEW"
  | "ROUTE_CHANGE"
  | "SCROLL_DEPTH"
  | "DWELL_PULSE"
  | "CLICK"
  | "RAGE_CLICK"
  | "DEAD_CLICK"
  | "EXIT_INTENT"
  | "CONVERSION";

export interface VisEvent {
  eventId: string;
  sessionId: string;
  visitorId: string;
  eventType: VisEventType;
  pagePath: string;
  pageTitle: string;
  referrer?: string;
  scrollPct?: number;
  dwellSeconds?: number;
  targetSelector?: string;
  metadata?: Record<string, any>;
  timestamp: number;
}

export interface VisSession {
  sessionId: string;
  visitorId: string;
  startedAt: number;
  lastActiveAt: number;
  durationSeconds: number;
  activeDwellSeconds: number;
  entryPage: string;
  exitPage: string;
  pageviewsCount: number;
  eventsCount: number;
  maxScrollPct: number;
  rageClicksCount: number;
  deadClicksCount: number;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  referrerDomain?: string;
}

export interface VisVisitorRecord {
  visitorId: string;
  fingerprintHash: string;
  geo: VisitorGeo;
  device: VisitorDevice;
  hcp: HcpProfile;
  bot: BotAssessment;
  firstSeenAt: number;
  lastSeenAt: number;
  totalSessions: number;
  totalPageviews: number;
  totalDwellSeconds: number;
  isOnline: boolean;
  recentSessions?: VisSession[];
}

export interface VisBeaconPayload {
  visitorId: string;
  sessionId: string;
  fingerprint: {
    hash: string;
    canvasHash?: string;
    webglVendor?: string;
    screen: string;
    viewport: string;
    timezone: string;
    language: string;
    hardwareConcurrency?: number;
  };
  device: VisitorDevice;
  events: Omit<VisEvent, "eventId" | "sessionId" | "visitorId">[];
  sessionMeta?: {
    entryPage?: string;
    referrer?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    activeDwellSeconds?: number;
    maxScrollPct?: number;
  };
}

export interface VisAnalyticsSummary {
  livePulse: {
    activeVisitorsNow: number;
    activePages: { path: string; count: number }[];
    recentEvents: {
      type: VisEventType;
      page: string;
      role: DetectedRole;
      institution?: string;
      timeAgo: string;
    }[];
  };
  metrics: {
    totalVisitors: number;
    totalSessions: number;
    totalPageviews: number;
    avgDwellSeconds: number;
    avgScrollDepthPct: number;
    bounceRatePct: number;
    botTrafficPct: number;
    qualifiedLeadsCount: number;
  };
  hcpIntelligence: {
    topInstitutions: {
      name: string;
      type: OrgType;
      visitorsCount: number;
      leadScoreAvg: number;
      primarySpecialty: string;
    }[];
    specialtyAffinity: {
      specialty: string;
      impressions: number;
      leadScoreAvg: number;
    }[];
    roleDistribution: {
      role: DetectedRole;
      count: number;
    }[];
  };
  uxHealth: {
    rageClicksTotal: number;
    deadClicksTotal: number;
    frictionHotspots: {
      page: string;
      selector: string;
      rageClicks: number;
      deadClicks: number;
    }[];
    highBouncePages: {
      path: string;
      bounceRate: number;
      pageviews: number;
    }[];
  };
  acquisition: {
    topReferrers: { domain: string; count: number }[];
    topCampaigns: { campaign: string; visitors: number; leads: number }[];
    deviceClasses: { desktop: number; mobile: number; tablet: number };
    topCities: { city: string; country: string; count: number }[];
  };
  leadBoard: VisVisitorRecord[];
}
