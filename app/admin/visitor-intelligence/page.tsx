"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Activity,
  Users,
  Building2,
  Clock,
  MousePointerClick,
  ShieldAlert,
  Download,
  RefreshCw,
  Search,
  Sparkles,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  Flame,
  Globe,
  Monitor,
  Smartphone,
  Eye,
  Crosshair,
  BadgeAlert,
  ArrowUpRight,
} from "lucide-react";
import { VisAnalyticsSummary, VisVisitorRecord, DetectedRole, OrgType } from "@/modules/vis/types";

export default function VisitorIntelligencePage() {
  const [data, setData] = useState<VisAnalyticsSummary | null>(null);
  const [timeframeDays, setTimeframeDays] = useState<number>(7);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"live" | "leads" | "institutions" | "ux" | "attribution">("live");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVisitor, setSelectedVisitor] = useState<VisVisitorRecord | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchAnalytics = useCallback(async (days: number) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await fetch(`/api/vis/analytics?days=${days}`);
      if (!res.ok) {
        throw new Error(`Failed to load visitor intelligence (${res.status})`);
      }
      const json: VisAnalyticsSummary = await res.json();
      setData(json);
    } catch (err: any) {
      console.error("Error fetching VIS summary:", err);
      setError(err?.message || "Failed to load VIS telemetry");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics(timeframeDays);
  }, [timeframeDays, fetchAnalytics]);

  // Periodic auto-refresh for live pulse
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      fetch(`/api/vis/analytics?days=${timeframeDays}`)
        .then((r) => r.ok && r.json())
        .then((fresh) => {
          if (fresh) setData(fresh);
        })
        .catch(() => {});
    }, 12000);
    return () => clearInterval(interval);
  }, [autoRefresh, timeframeDays]);

  const handleExportCsv = () => {
    window.open("/api/vis/export", "_blank");
  };

  const getRoleBadge = (role: DetectedRole) => {
    switch (role) {
      case "DOCTOR":
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">Doctor / Clinician</span>;
      case "SURGEON":
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border border-purple-200 dark:border-purple-800">Surgeon / Specialist</span>;
      case "RECRUITER":
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800">Hospital Recruiter</span>;
      case "RESIDENT":
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Medical Resident</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">Healthcare Visitor</span>;
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          <Flame className="w-3 h-3 text-emerald-600 animate-pulse" /> {score} / 100
        </span>
      );
    }
    if (score >= 60) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
          <TrendingUp className="w-3 h-3 text-blue-600" /> {score} / 100
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
        {score} / 100
      </span>
    );
  };

  const filteredLeads = (data?.leadBoard || []).filter((l) => {
    const q = searchQuery.toLowerCase();
    return (
      (l.hcp.organizationName || "").toLowerCase().includes(q) ||
      l.geo.city.toLowerCase().includes(q) ||
      l.hcp.detectedRole.toLowerCase().includes(q) ||
      l.hcp.specialties.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-heading">
              Visitor Intelligence &amp; Lead Discovery (VIS)
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 uppercase tracking-wider">
              Autonomous
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Real-time reverse-IP institutional detection, clinical specialty intent scoring, friction radar, and bot shield.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Timeframe Select */}
          <div className="flex rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-0.5">
            {[
              { label: "24H", days: 1 },
              { label: "7D", days: 7 },
              { label: "30D", days: 30 },
            ].map((t) => (
              <button
                key={t.days}
                onClick={() => setTimeframeDays(t.days)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  timeframeDays === t.days
                    ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Auto Refresh Toggle */}
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition ${
              autoRefresh
                ? "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? "animate-spin" : ""}`} style={{ animationDuration: "8s" }} />
            {autoRefresh ? "Live Pulse Active" : "Paused"}
          </button>

          {/* Export CSV */}
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Export Leads (CSV)
          </button>
        </div>
      </div>

      {/* KPI Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Live Active */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Live Concurrent</span>
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 font-heading">
            {data?.livePulse.activeVisitorsNow ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
            <Activity className="w-3 h-3" /> Browsing clinical pages now
          </p>
        </div>

        {/* Total Visitors */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Period Visitors</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 font-heading">
            {data?.metrics.totalVisitors.toLocaleString() ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {data?.metrics.totalPageviews.toLocaleString() ?? 0} total clinical pageviews
          </p>
        </div>

        {/* Avg Dwell & Depth */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Active Dwell Time</span>
            <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 font-heading">
            {data?.metrics.avgDwellSeconds ?? 0}s
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Avg scroll depth: {data?.metrics.avgScrollDepthPct ?? 0}%
          </p>
        </div>

        {/* Qualified Leads */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Qualified Leads</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-heading">
            {data?.metrics.qualifiedLeadsCount.toLocaleString() ?? 0}
          </div>
          <p className="mt-1 text-[11px] text-indigo-600/80 dark:text-indigo-400/80 font-medium">
            Intent score ≥ 65 (High-value)
          </p>
        </div>

        {/* Bot & Threat Rate */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Bot Filter Rate</span>
            <ShieldAlert className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 font-heading">
            {data?.metrics.botTrafficPct ?? 0}%
          </div>
          <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
            Scrapers isolated from metrics
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <nav className="flex space-x-6 text-sm font-medium">
          {[
            { id: "live", label: "Live Pulse & Flow", icon: Activity },
            { id: "leads", label: "Qualified Lead Board", icon: Crosshair },
            { id: "institutions", label: "Hospitals & Specialties", icon: Building2 },
            { id: "ux", label: "UX Friction Radar", icon: MousePointerClick },
            { id: "attribution", label: "Attribution & Campaigns", icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-3 border-b-2 font-medium transition ${
                  isActive
                    ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* TAB 1: LIVE PULSE & REAL-TIME FLOW */}
      {activeTab === "live" && data && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Pages */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Active Pages Browsed Now</span>
              <span className="text-xs font-normal text-slate-500">Real-time</span>
            </h3>
            <div className="space-y-2">
              {data.livePulse.activePages.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
                >
                  <div className="truncate pr-3">
                    <span className="text-xs font-mono font-semibold text-slate-800 dark:text-slate-200">
                      {p.path}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {p.count} active
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="lg:col-span-2 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Live Clinician Activity Stream</span>
              <span className="text-xs font-normal text-emerald-600 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Live Ingestion
              </span>
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[380px] overflow-y-auto">
              {data.livePulse.recentEvents.map((evt, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                        evt.type === "RAGE_CLICK"
                          ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          : evt.type === "CONVERSION"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {evt.type}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {evt.institution || "Healthcare Professional"}
                      </span>
                      <span className="text-slate-400 mx-1.5">•</span>
                      <span className="text-slate-500 font-mono">{evt.page}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getRoleBadge(evt.role)}
                    <span className="text-slate-400 text-[11px]">{evt.timeAgo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QUALIFIED LEAD BOARD */}
      {activeTab === "leads" && data && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by hospital, city, role, or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <span className="text-xs text-slate-500">
              Showing {filteredLeads.length} of {data.leadBoard.length} qualified leads
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4">Detected Institution / Visitor</th>
                  <th className="py-3 px-4">Role &amp; Specialty</th>
                  <th className="py-3 px-4">Lead Score</th>
                  <th className="py-3 px-4">Stage</th>
                  <th className="py-3 px-4">Geography</th>
                  <th className="py-3 px-4">Engagement</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredLeads.map((lead) => (
                  <tr key={lead.visitorId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {lead.hcp.organizationName || "Independent Healthcare Visitor"}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">{lead.visitorId}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        {getRoleBadge(lead.hcp.detectedRole)}
                        <span className="text-[11px] text-slate-500">{lead.hcp.specialties.join(", ")}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{getScoreBadge(lead.hcp.intentScore)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
                        {lead.hcp.intentStage.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div>{lead.geo.city}</div>
                      <div className="text-[11px] text-slate-400">{lead.geo.country}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div>{lead.totalPageviews} views ({lead.totalDwellSeconds}s)</div>
                      <div className="text-[11px] text-slate-400">{lead.totalSessions} sessions</div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedVisitor(lead)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
                      >
                        <Eye className="w-3.5 h-3.5" /> Dossier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: INSTITUTIONS & SPECIALTY BREAKDOWN */}
      {activeTab === "institutions" && data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Institutions */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Top Visiting Hospitals &amp; Medical Colleges</span>
              <Building2 className="w-4 h-4 text-slate-400" />
            </h3>
            <div className="space-y-3">
              {data.hcpIntelligence.topInstitutions.map((inst, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{inst.name}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Focus: <span className="text-indigo-600 dark:text-indigo-400">{inst.primarySpecialty}</span> • {inst.visitorsCount} visits
                    </p>
                  </div>
                  <div>{getScoreBadge(inst.leadScoreAvg)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Specialty Intent Affinity */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Clinical Specialty Intent Vector</span>
              <Sparkles className="w-4 h-4 text-indigo-500" />
            </h3>
            <div className="space-y-3">
              {data.hcpIntelligence.specialtyAffinity.map((spec, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{spec.specialty}</span>
                    <span className="text-slate-500 font-medium">{spec.impressions} interactions (Avg score: {spec.leadScoreAvg})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, spec.impressions * 18)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: UX FRICTION RADAR */}
      {activeTab === "ux" && data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rage Click Hotspots */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-rose-500" /> Friction Hotspots (Rage Clicks)
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                {data.uxHealth.rageClicksTotal} Frustrated Clicks
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Surfaces UI elements receiving 3+ rapid clicks in &lt; 500ms, indicating broken controls or slow responsiveness.
            </p>
            <div className="space-y-3">
              {data.uxHealth.frictionHotspots.map((h, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-rose-100 dark:border-rose-950 bg-rose-50/30 dark:bg-rose-950/20">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-800 dark:text-slate-200">{h.page}</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400">{h.rageClicks} rage clicks</span>
                  </div>
                  <div className="mt-1 text-[11px] font-mono text-slate-500">
                    Selector: <code className="text-rose-700 dark:text-rose-300">{h.selector}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* High Bounce Drop-offs */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>High Bounce Exit Funnels</span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </h3>
            <div className="space-y-3">
              {data.uxHealth.highBouncePages.map((p, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono font-semibold text-slate-800 dark:text-slate-200">{p.path}</span>
                    <div className="text-[11px] text-slate-500 mt-0.5">{p.pageviews} visits</div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {p.bounceRate}% bounce
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ATTRIBUTION & CAMPAIGNS */}
      {activeTab === "attribution" && data && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Referrers */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Traffic Source Acquisition</h3>
            <div className="space-y-2">
              {data.acquisition.topReferrers.map((r, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-800 text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{r.domain}</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{r.count} sessions</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Campaigns */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">UTM Campaigns &amp; Conversion</h3>
            <div className="space-y-2">
              {data.acquisition.topCampaigns.map((c, idx) => (
                <div key={idx} className="p-2.5 rounded bg-slate-50 dark:bg-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>{c.campaign}</span>
                    <span className="text-emerald-600 font-bold">{c.leads} leads</span>
                  </div>
                  <div className="text-[11px] text-slate-400">{c.visitors} total visits</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Geo Locations */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Geographic Density</h3>
            <div className="space-y-2">
              {data.acquisition.topCities.map((geo, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-50 dark:bg-slate-800 text-xs">
                  <span className="text-slate-800 dark:text-slate-200">
                    {geo.city}, {geo.country}
                  </span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{geo.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VISITOR DOSSIER MODAL */}
      {selectedVisitor && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {selectedVisitor.hcp.organizationName || "Independent Clinician Visitor"}
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedVisitor.visitorId}</p>
              </div>
              <button
                onClick={() => setSelectedVisitor(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-semibold p-1"
              >
                ✕ Close
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-xs">
              {/* Intelligence Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-400 block text-[10px] font-semibold uppercase">Lead Score</span>
                  <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    {selectedVisitor.hcp.intentScore} / 100
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-400 block text-[10px] font-semibold uppercase">Detected Role</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {selectedVisitor.hcp.detectedRole}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-slate-400 block text-[10px] font-semibold uppercase">Active Dwell</span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {selectedVisitor.totalDwellSeconds} seconds
                  </span>
                </div>
              </div>

              {/* Attributes */}
              <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">Device &amp; Telemetry Attributes</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>OS: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedVisitor.device.os}</span></div>
                  <div>Browser: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedVisitor.device.browser}</span></div>
                  <div>Screen: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedVisitor.device.screen}</span></div>
                  <div>Timezone: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedVisitor.device.timezone}</span></div>
                  <div>Bot Shield: <span className="font-semibold text-emerald-600">{selectedVisitor.bot.classification}</span></div>
                  <div>City: <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedVisitor.geo.city}, {selectedVisitor.geo.country}</span></div>
                </div>
              </div>

              {/* Specialties */}
              <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                <h4 className="font-bold text-slate-900 dark:text-slate-100">Specialty Affinity Vector</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedVisitor.hcp.specialties.map((spec, i) => (
                    <span key={i} className="px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-semibold text-[11px]">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedVisitor(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold text-xs transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
