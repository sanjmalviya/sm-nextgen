import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { scanLiveWebsite } from "@/lib/growth_os/agentEngine";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const scans = await db.websiteScans.find({ businessId: context.business.id });
    return NextResponse.json({
      success: true,
      latestScan: scans.length > 0 ? scans[scans.length - 1] : null,
      history: [...scans].reverse().slice(0, 10),
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load scans." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const body = await req.json();
    const url = (body.url || context.business?.website || "").trim();
    if (!url) {
      return NextResponse.json({ error: "Please enter a valid website URL to scan." }, { status: 400 });
    }

    const report = await scanLiveWebsite(url);
    const saved = await db.websiteScans.insertOne({
      businessId: context.business.id,
      ...report,
    });

    return NextResponse.json({ success: true, scan: saved }, { status: 201 });
  } catch (err) {
    console.error("Live website scan error:", err);
    return NextResponse.json(
      { error: `Could not reach website: ${err.message || "Request failed"}` },
      { status: 422 }
    );
  }
}
