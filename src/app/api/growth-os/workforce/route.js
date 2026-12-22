import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import {
  ensureWorkforceProvisioned,
  TOOL_CATALOG,
  DEFAULT_APPROVAL_POLICIES,
  DEPARTMENTS,
} from "@/lib/growth_os/workforceCatalog";
import {
  getWorkspaceProviderConfig,
  getPublicProviderConfig,
  MODEL_CATALOG,
} from "@/lib/growth_os/aiProviders";
import { orchestrateWithAiManager } from "@/lib/growth_os/workforceOrchestrator";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { workspace, business } = context;
    const [
      employees,
      tasks,
      approvals,
      policyRow,
      memory,
      usageLogs,
      orchestrations,
      rawProviderCfg,
    ] = await Promise.all([
      ensureWorkforceProvisioned(business, workspace.id),
      db.aiTasks.find({ workspaceId: workspace.id, businessId: business.id }),
      db.aiApprovals.find({ workspaceId: workspace.id, businessId: business.id }),
      db.aiApprovalPolicies.findOne({ workspaceId: workspace.id }),
      db.aiMemory.find({ workspaceId: workspace.id }),
      db.aiUsageLogs.find({ workspaceId: workspace.id }),
      db.aiOrchestrations.find({ workspaceId: workspace.id, businessId: business.id }),
      getWorkspaceProviderConfig(workspace.id),
    ]);

    return NextResponse.json({
      success: true,
      departments: DEPARTMENTS,
      toolCatalog: TOOL_CATALOG,
      modelCatalog: MODEL_CATALOG,
      employees,
      tasks: [...tasks].reverse(),
      approvals: [...approvals].reverse(),
      approvalPolicy: policyRow?.rules || DEFAULT_APPROVAL_POLICIES,
      memory: [...memory].reverse(),
      usageLogs: [...usageLogs].reverse().slice(0, 60),
      orchestrations: [...orchestrations].reverse().slice(0, 20),
      providerConfig: getPublicProviderConfig(rawProviderCfg),
    });
  } catch (err) {
    console.error("GET workforce error:", err);
    return NextResponse.json({ error: "Failed to load AI Workforce." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { user, workspace, business } = context;
    const body = await req.json();

    // Action 1: Central AI Manager Orchestration
    if (body.action === "orchestrate") {
      const result = await orchestrateWithAiManager({
        user,
        workspace,
        business,
        instruction: body.instruction,
      });
      return NextResponse.json({ success: true, ...result }, { status: 201 });
    }

    // Action 2: Hire / Create Custom AI Employee (Admins/Owners)
    if (body.action === "create_employee") {
      if (!body.name || !body.designation) {
        return NextResponse.json({ error: "Employee name and designation are required." }, { status: 400 });
      }
      const key = "custom_" + Date.now();
      const initials = body.name
        .trim()
        .split(/\s+/)
        .map((s) => s[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      const emp = await db.aiEmployees.insertOne({
        businessId: business.id,
        workspaceId: workspace.id,
        employeeKey: key,
        agentKey: key,
        name: body.name.trim(),
        designation: body.designation.trim(),
        role: body.designation.trim(),
        avatar: body.avatar || initials || "AI",
        department: body.department || "Custom",
        section: body.department || "Custom",
        isManager: false,
        isCustom: true,
        jobDescription: (body.jobDescription || "").trim() || `Custom AI specialist supporting ${business.name}.`,
        systemInstructions: (body.systemInstructions || "").trim() || "Execute assigned tasks accurately using authorized tools.",
        instructions: (body.systemInstructions || "").trim(),
        responsibilities: Array.isArray(body.responsibilities) ? body.responsibilities : [body.designation.trim()],
        knowledgeScopes: Array.isArray(body.knowledgeScopes) ? body.knowledgeScopes : ["Business Profile", "Business Objectives"],
        allowedTools: Array.isArray(body.allowedTools) ? body.allowedTools : ["read_business_profile", "create_internal_task"],
        permissions: { canApproveInternal: false, canRequestExternalApproval: true },
        modelProvider: body.modelProvider || "auto",
        modelName: body.modelName || "auto",
        memorySettings: { readSharedMemory: true, writeEmployeeMemory: true },
        status: "Active",
        tasksDone: 0,
        tasksFailed: 0,
        totalTokensUsed: 0,
        avgLatencyMs: 0,
      });

      return NextResponse.json({ success: true, employee: emp }, { status: 201 });
    }

    return NextResponse.json({ error: "Unknown workforce action." }, { status: 400 });
  } catch (err) {
    console.error("POST workforce error:", err);
    return NextResponse.json({ error: err.message || "Workforce operation failed." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const { business } = context;
    const body = await req.json();
    const { id, employeeKey, ...updates } = body;

    const existing = id
      ? await db.aiEmployees.findOne({ id, businessId: business.id })
      : await db.aiEmployees.findOne({ employeeKey, businessId: business.id });

    if (!existing) return NextResponse.json({ error: "AI Employee not found." }, { status: 404 });

    const cleanUpdates = {};
    const editable = [
      "name",
      "designation",
      "department",
      "jobDescription",
      "systemInstructions",
      "responsibilities",
      "knowledgeScopes",
      "allowedTools",
      "modelProvider",
      "modelName",
      "memorySettings",
      "status",
    ];
    for (const k of editable) {
      if (updates[k] !== undefined) cleanUpdates[k] = updates[k];
    }
    if (cleanUpdates.systemInstructions !== undefined) {
      cleanUpdates.instructions = cleanUpdates.systemInstructions;
    }
    if (cleanUpdates.designation !== undefined) {
      cleanUpdates.role = cleanUpdates.designation;
    }

    const updated = await db.aiEmployees.updateOne({ id: existing.id }, cleanUpdates);
    return NextResponse.json({ success: true, employee: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update AI employee profile." }, { status: 500 });
  }
}
