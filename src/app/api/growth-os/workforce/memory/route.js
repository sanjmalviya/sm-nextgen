import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const items = await db.aiMemory.find({ workspaceId: context.workspace.id });
    return NextResponse.json({ success: true, memory: [...items].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed loading Shared Business Memory." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const { user, workspace, business } = context;
    const body = await req.json();

    if (!body.title || !body.content) {
      return NextResponse.json({ error: "Memory title and content are required." }, { status: 400 });
    }

    const rec = await db.aiMemory.insertOne({
      workspaceId: workspace.id,
      businessId: business?.id || null,
      employeeKey: body.scope === "employee" ? body.employeeKey || null : null,
      scope: body.scope === "employee" ? "employee" : "shared",
      category: body.category || "Brand Guidelines",
      title: body.title.trim(),
      content: body.content.trim(),
      createdBy: user.name,
    });

    return NextResponse.json({ success: true, memoryItem: rec }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed storing business knowledge." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    if (!body.id) return NextResponse.json({ error: "Memory ID required." }, { status: 400 });

    const existing = await db.aiMemory.findOne({ id: body.id, workspaceId: context.workspace.id });
    if (!existing) return NextResponse.json({ error: "Memory entry not found." }, { status: 404 });

    const updated = await db.aiMemory.updateOne(
      { id: body.id },
      {
        ...(body.title && { title: body.title.trim() }),
        ...(body.content && { content: body.content.trim() }),
        ...(body.category && { category: body.category }),
      }
    );
    return NextResponse.json({ success: true, memoryItem: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed updating business memory." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Memory ID required." }, { status: 400 });

    await db.aiMemory.deleteOne({ id, workspaceId: context.workspace.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed deleting memory entry." }, { status: 500 });
  }
}
