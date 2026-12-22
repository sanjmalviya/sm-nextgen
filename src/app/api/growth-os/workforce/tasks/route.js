import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { ensureWorkforceProvisioned } from "@/lib/growth_os/workforceCatalog";
import { runSingleAiTask } from "@/lib/growth_os/workforceOrchestrator";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const tasks = await db.aiTasks.find({ workspaceId: context.workspace.id, businessId: context.business.id });
    return NextResponse.json({ success: true, tasks: [...tasks].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch AI tasks." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { user, workspace, business } = context;
    const body = await req.json();

    const employees = await ensureWorkforceProvisioned(business, workspace.id);
    const emp = employees.find((e) => (e.employeeKey || e.agentKey) === body.employeeKey) || employees[0];

    if (!body.title || !body.title.trim()) {
      return NextResponse.json({ error: "Task title is required." }, { status: 400 });
    }

    const newTask = await db.aiTasks.insertOne({
      workspaceId: workspace.id,
      businessId: business.id,
      employeeKey: emp.employeeKey || emp.agentKey,
      employeeName: emp.name,
      department: emp.department,
      title: body.title.trim(),
      description: (body.description || body.title).trim(),
      priority: body.priority || "High",
      deadline: body.deadline || "Today",
      status: body.runNow ? "Assigned" : "Pending",
      expectedOutput: body.expectedOutput || "Structured execution brief",
      actualOutput: "",
      executionLogs: [{ at: new Date().toISOString(), event: `Created by ${user.name}` }],
      approvalRequired: Boolean(body.approvalRequired),
    });

    if (body.runNow !== false) {
      const executed = await runSingleAiTask({ user, workspace, business, task: newTask });
      return NextResponse.json({ success: true, task: executed }, { status: 201 });
    }

    return NextResponse.json({ success: true, task: newTask }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Failed to create or execute AI task." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const { user, workspace, business } = context;
    const body = await req.json();
    const { id, action, status } = body;

    if (!id) return NextResponse.json({ error: "Task ID required." }, { status: 400 });
    const existing = await db.aiTasks.findOne({ id, workspaceId: workspace.id, businessId: business.id });
    if (!existing) return NextResponse.json({ error: "AI Task not found." }, { status: 404 });

    if (action === "execute" || action === "retry") {
      const executed = await runSingleAiTask({ user, workspace, business, task: existing });
      return NextResponse.json({ success: true, task: executed });
    }

    const updated = await db.aiTasks.updateOne(
      { id },
      {
        ...(status && { status }),
        executionLogs: [
          ...(existing.executionLogs || []),
          { at: new Date().toISOString(), event: `Status changed to ${status || existing.status} by ${user.name}` },
        ],
      }
    );
    return NextResponse.json({ success: true, task: updated });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Failed updating task." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Task ID required." }, { status: 400 });

    await db.aiTasks.deleteOne({ id, workspaceId: context.workspace.id, businessId: context.business.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed deleting task." }, { status: 500 });
  }
}
