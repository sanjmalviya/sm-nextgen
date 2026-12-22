import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import {
  ensureSectionAgentsForBusiness,
  executeSectionAgent,
} from "@/lib/growth_os/agentEngine";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    if (!context.isProfileComplete) {
      return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });
    }

    const { business } = context;
    const employees = await ensureSectionAgentsForBusiness(business.id);
    const runs = await db.agentRuns.find({ businessId: business.id });

    return NextResponse.json({
      success: true,
      aiEmployees: employees,
      agentRuns: [...runs].reverse().slice(0, 40),
    });
  } catch (err) {
    console.error("GET Agents error:", err);
    return NextResponse.json({ error: "Failed to load section AI employees." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    if (!context.isProfileComplete) {
      return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });
    }

    const { business } = context;
    const body = await req.json();
    const { action = "run_single", agentKey, customTask, userInstructions } = body;

    if (action === "run_all") {
      const employees = await ensureSectionAgentsForBusiness(business.id);
      const activeEmployees = employees.filter((e) => e.status === "Active");
      const results = [];
      for (const emp of activeEmployees) {
        const res = await executeSectionAgent({
          business,
          agentKey: emp.agentKey,
          customTask: customTask || emp.defaultPrompt,
          userInstructions: emp.instructions,
        });
        results.push(res);
      }
      const updatedEmployees = await db.aiEmployees.find({ businessId: business.id });
      const runs = await db.agentRuns.find({ businessId: business.id });
      return NextResponse.json({
        success: true,
        executedCount: results.length,
        aiEmployees: updatedEmployees,
        agentRuns: [...runs].reverse().slice(0, 40),
      });
    }

    if (!agentKey) {
      return NextResponse.json({ error: "agentKey is required." }, { status: 400 });
    }

    const result = await executeSectionAgent({
      business,
      agentKey,
      customTask,
      userInstructions,
    });

    const updatedEmployees = await db.aiEmployees.find({ businessId: business.id });
    const runs = await db.agentRuns.find({ businessId: business.id });

    return NextResponse.json({
      success: true,
      result,
      aiEmployees: updatedEmployees,
      agentRuns: [...runs].reverse().slice(0, 40),
    });
  } catch (err) {
    console.error("POST Agents error:", err);
    return NextResponse.json({ error: "Failed to execute AI agent." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    const { business } = context;
    const body = await req.json();
    const { id, agentKey, status, instructions, defaultPrompt } = body;

    let existing = id
      ? await db.aiEmployees.findOne({ id, businessId: business.id })
      : await db.aiEmployees.findOne({ agentKey, businessId: business.id });

    if (!existing) {
      return NextResponse.json({ error: "AI employee not found." }, { status: 404 });
    }

    const updated = await db.aiEmployees.updateOne(
      { id: existing.id },
      {
        ...(status && { status }),
        ...(instructions !== undefined && { instructions }),
        ...(defaultPrompt !== undefined && { defaultPrompt }),
      }
    );

    const employees = await db.aiEmployees.find({ businessId: business.id });
    return NextResponse.json({ success: true, employee: updated, aiEmployees: employees });
  } catch (err) {
    console.error("PUT Agents error:", err);
    return NextResponse.json({ error: "Failed to update AI employee." }, { status: 500 });
  }
}
