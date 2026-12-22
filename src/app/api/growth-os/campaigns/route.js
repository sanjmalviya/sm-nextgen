import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const campaigns = await db.campaigns.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, campaigns: [...campaigns].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load campaigns." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const body = await req.json();
    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ error: "Campaign name is required." }, { status: 400 });
    }

    const spend = Number(body.spend) || 0;
    const leads = Number(body.leads) || 0;
    const revenue = Number(body.revenue) || 0;
    const cpl = leads > 0 ? Math.round(spend / leads) : 0;
    const roas = spend > 0 ? `${(revenue / spend).toFixed(1)}x` : "0x";

    const rec = await db.campaigns.insertOne({
      businessId: context.business.id,
      name: body.name.trim(),
      channel: body.channel || "Meta Ads",
      status: body.status || "Active",
      spend,
      leads,
      revenue,
      cpl,
      roas,
    });

    return NextResponse.json({ success: true, campaign: rec }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create campaign." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: "Campaign ID required." }, { status: 400 });

    const existing = await db.campaigns.findOne({ id, businessId: context.business.id });
    if (!existing) return NextResponse.json({ error: "Campaign not found." }, { status: 404 });

    const spend = updates.spend !== undefined ? Number(updates.spend) : Number(existing.spend) || 0;
    const leads = updates.leads !== undefined ? Number(updates.leads) : Number(existing.leads) || 0;
    const revenue = updates.revenue !== undefined ? Number(updates.revenue) : Number(existing.revenue) || 0;
    const cpl = leads > 0 ? Math.round(spend / leads) : 0;
    const roas = spend > 0 ? `${(revenue / spend).toFixed(1)}x` : existing.roas || "0x";

    const updated = await db.campaigns.updateOne({ id }, { ...updates, spend, leads, revenue, cpl, roas });
    return NextResponse.json({ success: true, campaign: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update campaign." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Campaign ID required." }, { status: 400 });

    await db.campaigns.deleteOne({ id, businessId: context.business.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete campaign." }, { status: 500 });
  }
}
