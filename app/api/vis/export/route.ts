import { NextRequest, NextResponse } from "next/server";
import { getVisAnalyticsSummary } from "@/modules/vis/lib/vis-db";
import { getAdminSession, hasPermission } from "@/modules/admin/lib/rbac";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const admin = await getAdminSession(req.headers);
    if (!admin || !hasPermission(admin, "analytics.read")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const summary = await getVisAnalyticsSummary(30);
    const leads = summary.leadBoard;

    // Build CSV
    const headers = [
      "Visitor ID",
      "Organization",
      "Org Type",
      "Detected Role",
      "Specialties",
      "Intent Score",
      "Intent Stage",
      "City",
      "Country",
      "Device",
      "Total Pageviews",
      "Total Dwell (sec)",
      "High Value Lead",
    ];

    const rows = leads.map((l) => [
      l.visitorId,
      `"${(l.hcp.organizationName || "Unknown").replace(/"/g, '""')}"`,
      l.hcp.orgType,
      l.hcp.detectedRole,
      `"${l.hcp.specialties.join(", ")}"`,
      l.hcp.intentScore,
      l.hcp.intentStage,
      l.geo.city,
      l.geo.country,
      `${l.device.os} / ${l.device.browser}`,
      l.totalPageviews,
      l.totalDwellSeconds,
      l.hcp.isHighValueLead ? "YES" : "NO",
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="mgn_hcp_leads_${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Export failed" }, { status: 500 });
  }
}
