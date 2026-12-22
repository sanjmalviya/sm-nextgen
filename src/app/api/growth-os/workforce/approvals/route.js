import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { DEFAULT_APPROVAL_POLICIES } from "@/lib/growth_os/workforceCatalog";
import { executeApprovedAction } from "@/lib/growth_os/workforceTools";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const [approvals, policy] = await Promise.all([
      db.aiApprovals.find({ workspaceId: context.workspace.id, businessId: context.business.id }),
      db.aiApprovalPolicies.findOne({ workspaceId: context.workspace.id }),
    ]);

    return NextResponse.json({
      success: true,
      approvals: [...approvals].reverse(),
      policy: policy?.rules || DEFAULT_APPROVAL_POLICIES,
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed loading approvals." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const { user, workspace, business } = context;
    const body = await req.json();
    const { id, decision, reviewNote = "" } = body;

    if (!id || !decision) {
      return NextResponse.json({ error: "Approval id and decision ('approve'|'reject') are required." }, { status: 400 });
    }

    const approval = await db.aiApprovals.findOne({ id, workspaceId: workspace.id, businessId: business.id });
    if (!approval) return NextResponse.json({ error: "Approval record not found." }, { status: 404 });

    if (decision === "approve") {
      const updated = await executeApprovedAction({ approval, user, workspace, business, reviewNote });
      return NextResponse.json({ success: true, approval: updated });
    }

    // Reject cleanly with reviewer audit trail
    const now = new Date().toISOString();
    const rejected = await db.aiApprovals.updateOne(
      { id },
      {
        status: "Rejected",
        reviewerName: user.name,
        reviewerEmail: user.email,
        reviewNote: reviewNote || "Rejected by human reviewer",
        reviewedAt: now,
      }
    );

    if (approval.taskId) {
      const task = await db.aiTasks.findOne({ id: approval.taskId });
      if (task) {
        await db.aiTasks.updateOne(
          { id: task.id },
          {
            status: "Cancelled",
            executionLogs: [
              ...(task.executionLogs || []),
              { at: now, event: `Approval rejected by ${user.name}: ${reviewNote || "No reason stated"}` },
            ],
          }
        );
      }
    }

    return NextResponse.json({ success: true, approval: rejected });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Approval action failed." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    const rules = body.rules || {};

    const existing = await db.aiApprovalPolicies.findOne({ workspaceId: context.workspace.id });
    let updated;
    if (existing) {
      updated = await db.aiApprovalPolicies.updateOne(
        { id: existing.id },
        { rules: { ...DEFAULT_APPROVAL_POLICIES, ...existing.rules, ...rules } }
      );
    } else {
      updated = await db.aiApprovalPolicies.insertOne({
        workspaceId: context.workspace.id,
        rules: { ...DEFAULT_APPROVAL_POLICIES, ...rules },
      });
    }
    return NextResponse.json({ success: true, policy: updated.rules });
  } catch (err) {
    return NextResponse.json({ error: "Failed saving approval policy." }, { status: 500 });
  }
}
