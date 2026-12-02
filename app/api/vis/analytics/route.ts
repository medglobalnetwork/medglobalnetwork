import { NextRequest, NextResponse } from "next/server";
import { getVisAnalyticsSummary } from "@/modules/vis/lib/vis-db";
import { getAdminSession, hasPermission } from "@/modules/admin/lib/rbac";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const admin = await getAdminSession(req.headers);
    if (!admin || !hasPermission(admin, "analytics.read")) {
      return NextResponse.json(
        { error: "Unauthorized. Admin privileges with analytics.read permission required." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const days = parseInt(searchParams.get("days") || "7", 10);

    const summary = await getVisAnalyticsSummary(isNaN(days) ? 7 : days);
    return NextResponse.json(summary, { status: 200 });
  } catch (err: any) {
    console.error("VIS Analytics Fetch Error:", err?.message);
    return NextResponse.json({ error: "Failed to fetch visitor analytics" }, { status: 500 });
  }
}
