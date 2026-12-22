import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { executeSectionAgent } from "@/lib/growth_os/agentEngine";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const [rules, workflows] = await Promise.all([
      db.automations.find({ businessId: context.business.id }),
      db.workflows.find({ businessId: context.business.id }),
    ]);

    return NextResponse.json({ success: true, rules, workflows });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load automations." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { business } = context;
    const body = await req.json();

    // Execute a workflow LIVE against workspace DB + AI Engineer ("Dev")
    if (body.action === "execute_workflow") {
      const workflow = body.workflowId
        ? await db.workflows.findOne({ id: body.workflowId, businessId: business.id })
        : (await db.workflows.find({ businessId: business.id }))[0];

      const stepsList = body.steps || workflow?.steps || [];
      const stepsDesc = stepsList.map((s, i) => `${i + 1}. [${s.type}] ${s.label}`).join("\n");

      const agentRes = await executeSectionAgent({
        business,
        agentKey: "automation_ops",
        customTask: `Execute the following multi-step workflow live against ${business.name}'s database state and report concrete step-by-step execution outputs:\n${stepsDesc}`,
      });

      if (workflow) {
        await db.workflows.updateOne(
          { id: workflow.id },
          {
            runs: (Number(workflow.runs) || 0) + 1,
            lastRunAt: new Date().toISOString(),
            ...(body.steps ? { steps: body.steps } : {}),
          }
        );
      }

      const [rules, workflows] = await Promise.all([
        db.automations.find({ businessId: business.id }),
        db.workflows.find({ businessId: business.id }),
      ]);

      return NextResponse.json({
        success: true,
        executionOutput: agentRes.output,
        runRecord: agentRes.runRecord,
        rules,
        workflows,
      });
    }

    // Trigger/run an automation rule LIVE
    if (body.action === "run_rule" && body.ruleId) {
      const rule = await db.automations.findOne({ id: body.ruleId, businessId: business.id });
      if (!rule) return NextResponse.json({ error: "Rule not found." }, { status: 404 });

      const agentRes = await executeSectionAgent({
        business,
        agentKey: "automation_ops",
        customTask: `Execute automation rule "${rule.name}" (Trigger: ${rule.trigger} -> Action: ${rule.action}) right now using real workspace records.`,
      });

      await db.automations.updateOne(
        { id: rule.id },
        { runs: (Number(rule.runs) || 0) + 1 }
      );

      const rules = await db.automations.find({ businessId: business.id });
      return NextResponse.json({ success: true, rules, executionOutput: agentRes.output });
    }

    // Create new automation rule
    if (!body.name) return NextResponse.json({ error: "Rule name required." }, { status: 400 });
    const rule = await db.automations.insertOne({
      businessId: business.id,
      name: body.name.trim(),
      trigger: body.trigger || "Manual / Event Trigger",
      action: body.actionDesc || "Run AI Section Check + Notify Team",
      active: true,
      runs: 0,
    });

    return NextResponse.json({ success: true, rule }, { status: 201 });
  } catch (err) {
    console.error("POST Automations error:", err);
    return NextResponse.json({ error: "Failed to execute automation." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const body = await req.json();
    const { type, id, active, steps, name } = body;

    if (type === "workflow") {
      const existing = id
        ? await db.workflows.findOne({ id, businessId: context.business.id })
        : (await db.workflows.find({ businessId: context.business.id }))[0];
      if (!existing) return NextResponse.json({ error: "Workflow not found." }, { status: 404 });

      const updated = await db.workflows.updateOne(
        { id: existing.id },
        {
          ...(steps && { steps }),
          ...(name && { name }),
          ...(active !== undefined && { active: Boolean(active) }),
        }
      );
      return NextResponse.json({ success: true, workflow: updated });
    }

    const existingRule = await db.automations.findOne({ id, businessId: context.business.id });
    if (!existingRule) return NextResponse.json({ error: "Rule not found." }, { status: 404 });

    const updatedRule = await db.automations.updateOne(
      { id },
      { active: active !== undefined ? Boolean(active) : !existingRule.active }
    );
    return NextResponse.json({ success: true, rule: updatedRule });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update automation." }, { status: 500 });
  }
}
