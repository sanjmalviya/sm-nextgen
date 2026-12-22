import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const notifications = await db.notifications.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, notifications: [...notifications].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load notifications." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    const bId = context.business.id;

    if (body.markAll) {
      const all = await db.notifications.find({ businessId: bId, unread: true });
      await Promise.all(all.map((n) => db.notifications.updateOne({ id: n.id }, { unread: false })));
    } else if (body.id) {
      await db.notifications.updateOne({ id: body.id, businessId: bId }, { unread: false });
    }

    const updated = await db.notifications.find({ businessId: bId });
    return NextResponse.json({ success: true, notifications: [...updated].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update notifications." }, { status: 500 });
  }
}
