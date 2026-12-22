import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const teamMembers = await db.teamMembers.find({ workspaceId: context.workspace.id });
    return NextResponse.json({ success: true, teamMembers });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch team." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    if (!body.name || !body.email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }
    const member = await db.teamMembers.insertOne({
      workspaceId: context.workspace.id,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      role: body.role || "Manager",
      status: "Invited",
    });
    return NextResponse.json({ success: true, member }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to invite team member." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Member ID required." }, { status: 400 });

    await db.teamMembers.deleteOne({ id, workspaceId: context.workspace.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to remove member." }, { status: 500 });
  }
}
