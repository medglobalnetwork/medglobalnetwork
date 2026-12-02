import { NextRequest, NextResponse } from "next/server";
import { ingestVisBeacon, ensureVisTables } from "@/modules/vis/lib/vis-db";
import { VisBeaconPayload } from "@/modules/vis/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const rawIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "Unknown";
    const referrer = req.headers.get("referer") || undefined;
    const country = req.headers.get("x-vercel-ip-country") || "India";
    const city = req.headers.get("x-vercel-ip-city") || "New Delhi";
    const region = req.headers.get("x-vercel-ip-country-region") || "Delhi";

    const body: VisBeaconPayload = await req.json();

    if (!body || !body.fingerprint) {
      return NextResponse.json({ error: "Invalid beacon payload" }, { status: 400 });
    }

    // Lazy initialization of PG tables
    ensureVisTables().catch(() => {});

    const result = await ingestVisBeacon(body, {
      ip: rawIp,
      userAgent,
      referrer,
      country,
      city,
      region,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err: any) {
    console.error("VIS Beacon Ingest Error:", err?.message);
    return NextResponse.json({ error: "Ingestion failed" }, { status: 500 });
  }
}
