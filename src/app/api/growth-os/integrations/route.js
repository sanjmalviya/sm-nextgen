import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const records = await db.integrations.find({ workspaceId: context.workspace.id });
    return NextResponse.json({ success: true, integrations: records, workspace: context.workspace });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load integrations." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const { workspace, business } = context;
    const body = await req.json();

    // Update subscription plan request cleanly in workspace record
    if (body.action === "update_plan" && body.planName) {
      const updatedWs = await db.workspaces.updateOne(
        { id: workspace.id },
        { plan: body.planName, billingCycle: body.billingCycle || "Monthly" }
      );
      return NextResponse.json({ success: true, workspace: updatedWs, message: `Workspace plan updated to ${body.planName}.` });
    }

    // Save or toggle channel integration / webhook URL
    const { provider, status, metadata } = body;
    if (!provider) return NextResponse.json({ error: "Provider is required." }, { status: 400 });

    const existing = await db.integrations.findOne({ workspaceId: workspace.id, provider });
    let rec;
    if (existing) {
      rec = await db.integrations.updateOne(
        { id: existing.id },
        {
          status: status || (existing.status === "CONNECTED" ? "DISCONNECTED" : "CONNECTED"),
          ...(metadata ? { metadata } : {}),
          lastSyncedAt: new Date().toISOString(),
        }
      );
    } else {
      rec = await db.integrations.insertOne({
        workspaceId: workspace.id,
        businessId: business?.id || null,
        provider,
        status: status || "CONNECTED",
        accountEmail: context.user.email,
        metadata: metadata || {},
        lastSyncedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({ success: true, integration: rec });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update integration." }, { status: 500 });
  }
}
