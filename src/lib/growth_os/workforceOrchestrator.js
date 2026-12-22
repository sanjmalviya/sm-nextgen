// Central AI Manager & Multi-Agent Delegation Orchestrator
// Handles natural language founder commands -> Task decomposition -> Wave-based parallel & handoff execution -> Human approval staging
import db from "./db";
import { routeAndExecuteAi } from "./aiProviders";
import { ensureWorkforceProvisioned } from "./workforceCatalog";
import { executeAuthorizedTool } from "./workforceTools";

// Build shared workspace context snippet for Manager & Specialist prompts
async function gatherLiveBriefContext(workspaceId, business) {
  const [memories, leads, campaigns, keywords, reviews, tasks] = await Promise.all([
    db.aiMemory.find({ workspaceId }),
    db.leads.find({ businessId: business.id }),
    db.campaigns.find({ businessId: business.id }),
    db.keywords.find({ businessId: business.id }),
    db.reviews.find({ businessId: business.id }),
    db.tasks.find({ businessId: business.id }),
  ]);

  return {
    business: {
      name: business.name,
      category: business.category,
      city: business.city,
      website: business.website || "Not set",
      primaryGoal: business.primaryGoal || "Sustainable customer acquisition & conversion growth",
      services: business.services || [],
      googleConnected: Boolean(business.googleConnected),
    },
    counts: {
      leads: leads.length,
      openLeadsValue: leads.filter((l) => l.stage !== "Won").reduce((s, l) => s + (Number(l.value) || 0), 0),
      wonLeadsValue: leads.filter((l) => l.stage === "Won").reduce((s, l) => s + (Number(l.value) || 0), 0),
      campaigns: campaigns.length,
      keywords: keywords.length,
      reviews: reviews.length,
      pendingTasks: tasks.filter((t) => t.status !== "Completed" && t.status !== "COMPLETED").length,
    },
    sharedMemory: memories.slice(0, 12).map((m) => `[${m.category}] ${m.title}: ${m.content}`),
  };
}

// Parse JSON cleanly from model response
function parseJsonBlock(text, fallback) {
  try {
    const clean = String(text || "")
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(clean.slice(start, end + 1));
    }
  } catch (e) {}
  return fallback;
}

// Run a single AI Employee Task directly with its tools, system instructions & provider preference
export async function runSingleAiTask({ user, workspace, business, task }) {
  const employees = await ensureWorkforceProvisioned(business, workspace.id);
  const employee =
    employees.find((e) => (e.employeeKey || e.agentKey) === task.employeeKey) ||
    employees[0];

  const logs = [...(task.executionLogs || [])];
  const log = (msg) => logs.push({ at: new Date().toISOString(), event: msg });

  log(`Assigned to ${employee.name} (${employee.designation}) · Dept: ${employee.department}`);
  await db.aiTasks.updateOne({ id: task.id }, { status: "In Progress", executionLogs: logs });

  try {
    // 1. Gather authorized tool telemetry before model reasoning
    const toolOutputs = {};
    const safeReadTools = (employee.allowedTools || []).filter((t) =>
      ["read_business_profile", "read_crm_leads", "read_marketing_analytics", "read_reviews_feedback", "read_seo_competitors"].includes(t)
    );
    for (const toolId of safeReadTools) {
      const res = await executeAuthorizedTool({ user, workspace, business, employee, toolId, taskId: task.id });
      toolOutputs[toolId] = res.data;
    }

    // If task mentions scanning website and employee can scan websites
    if (
      (employee.allowedTools || []).includes("scan_live_website") &&
      (String(task.description).toLowerCase().includes("website") || String(task.title).toLowerCase().includes("seo")) &&
      business.website
    ) {
      const scanRes = await executeAuthorizedTool({
        user,
        workspace,
        business,
        employee,
        toolId: "scan_live_website",
        params: { url: business.website },
        taskId: task.id,
      });
      toolOutputs.scan_live_website = scanRes.data;
    }

    log(`Authorized tool reads completed (${Object.keys(toolOutputs).join(", ") || "profile context"})`);

    const taskCategory =
      employee.department === "Marketing"
        ? "marketing"
        : employee.department === "Sales"
        ? "sales"
        : employee.department === "Research"
        ? "research"
        : employee.employeeKey === "ops_manager"
        ? "operations"
        : "strategy";

    const systemPrompt = `You are ${employee.name}, "${employee.designation}" in the ${employee.department} department at SM NextGen Growth OS™ for "${business.name}".
JOB DESCRIPTION: ${employee.jobDescription}
SYSTEM INSTRUCTIONS: ${employee.systemInstructions}
RULES:
1. Reference ONLY actual workspace telemetry provided below. Never fabricate analytics, client metrics, or fake KPIs.
2. Output crisp executive prose (under 240 words).
3. If the task explicitly involves publishing posts externally, launching paid ads, changing budgets, bulk messaging, or deleting records, output an additional JSON action block at the end:
\`\`\`json
{"proposedApprovalAction": {"toolId": "publish_social_post|launch_ad_campaign|update_ad_budget|send_bulk_whatsapp|send_external_email", "title": "...", "summary": "...", "payload": {}}}
\`\`\``;

    const userPrompt = `TASK TITLE: ${task.title}
TASK BRIEF: ${task.description}
${task.handoffContext ? `\nHANDOFF CONTEXT FROM TEAMMATE:\n${task.handoffContext}\n` : ""}
EXPECTED DELIVERABLE: ${task.expectedOutput || "Structured, actionable departmental deliverable"}

AUTHORIZED WORKSPACE DATA:
${JSON.stringify(toolOutputs, null, 2).slice(0, 5500)}`;

    const aiRes = await routeAndExecuteAi({
      workspaceId: workspace.id,
      businessId: business.id,
      employee,
      taskCategory,
      systemPrompt,
      userPrompt,
    });

    log(`Executed via ${aiRes.provider.toUpperCase()} (${aiRes.model}) · ${aiRes.totalTokens} tokens · $${aiRes.estimatedCostUsd.toFixed(5)} USD · ${aiRes.latencyMs}ms`);

    // Check if employee staged a sensitive action requiring human approval
    let finalStatus = "Completed";
    let approvalId = task.approvalId || null;
    const cleanOutput = aiRes.text.replace(/```json[\s\S]*?```/g, "").trim();

    const actionJson = parseJsonBlock(aiRes.text, null);
    if (actionJson?.proposedApprovalAction?.toolId) {
      const prop = actionJson.proposedApprovalAction;
      if ((employee.allowedTools || []).includes(prop.toolId)) {
        const execTool = await executeAuthorizedTool({
          user,
          workspace,
          business,
          employee,
          toolId: prop.toolId,
          params: prop,
          taskId: task.id,
        });
        if (execTool.status === "AWAITING_APPROVAL") {
          finalStatus = "Awaiting Approval";
          approvalId = execTool.approvalId;
          log(`Escalated "${prop.title}" to Human Approval Queue (ID: ${approvalId})`);
        }
      } else {
        log(`Restricted action "${prop.toolId}" not enabled on ${employee.name}; checking task approval policy.`);
      }
    }

    // Ensure tasks explicitly marked "Hold for Human Approval" ALWAYS pause cleanly in Awaiting Approval
    if (finalStatus !== "Awaiting Approval" && task.approvalRequired && !approvalId) {
      const approval = await db.aiApprovals.insertOne({
        workspaceId: workspace.id,
        businessId: business.id,
        taskId: task.id,
        employeeKey: employee.employeeKey || employee.agentKey,
        employeeName: `${employee.name} (${employee.designation})`,
        actionType: "publish_social_post",
        title: `Review Deliverable: ${task.title}`,
        summary: cleanOutput.slice(0, 260) || aiRes.text.slice(0, 260),
        payload: { title: task.title, content: cleanOutput || aiRes.text },
        status: "Pending Approval",
      });
      finalStatus = "Awaiting Approval";
      approvalId = approval.id;
      log(`Held output in Awaiting Approval Queue (ID: ${approval.id}).`);
    }

    if (finalStatus === "Awaiting Approval") {
      await db.notifications.insertOne({
        businessId: business.id,
        title: `Human Approval Needed: ${task.title}`,
        body: `${employee.name} prepared an action awaiting your review.`,
        unread: true,
        targetNav: "ai-approvals",
      });
    }

    const updatedTask = await db.aiTasks.updateOne(
      { id: task.id },
      {
        status: finalStatus,
        actualOutput: cleanOutput || aiRes.text.trim(),
        executionLogs: logs,
        approvalId,
      }
    );

    // Update employee stats
    const doneCount = (Number(employee.tasksDone) || 0) + 1;
    const prevAvg = Number(employee.avgLatencyMs) || aiRes.latencyMs;
    const newAvg = Math.round((prevAvg + aiRes.latencyMs) / 2);
    await db.aiEmployees.updateOne(
      { id: employee.id },
      {
        tasksDone: doneCount,
        totalTokensUsed: (Number(employee.totalTokensUsed) || 0) + aiRes.totalTokens,
        avgLatencyMs: newAvg,
        lastRunAt: new Date().toISOString(),
        lastOutput: updatedTask.actualOutput,
      }
    );

    await db.agentRuns.insertOne({
      businessId: business.id,
      agentKey: employee.employeeKey,
      employeeName: employee.name,
      section: employee.department,
      prompt: task.description || task.title,
      output: updatedTask.actualOutput,
      source: `${aiRes.provider}:${aiRes.model}`,
      model: aiRes.model,
      status: finalStatus,
    });

    return updatedTask;
  } catch (err) {
    log(`Execution failed: ${err.message}`);
    await db.aiTasks.updateOne(
      { id: task.id },
      { status: "Failed", actualOutput: `Error: ${err.message}`, executionLogs: logs }
    );
    await db.aiEmployees.updateOne(
      { id: employee.id },
      { tasksFailed: (Number(employee.tasksFailed) || 0) + 1 }
    );
    throw err;
  }
}

// CENTRAL AI MANAGER ORCHESTRATION: Decompose -> Coordinate Parallel & Sequential Handoffs -> Unify -> Stage Approvals
export async function orchestrateWithAiManager({ user, workspace, business, instruction }) {
  const cleanGoal = (instruction || "").trim();
  if (!cleanGoal) throw new Error("Instruction for AI Growth Manager is required.");

  const employees = await ensureWorkforceProvisioned(business, workspace.id);
  const manager = employees.find((e) => e.employeeKey === "mgr_growth") || employees[0];
  const liveCtx = await gatherLiveBriefContext(workspace.id, business);

  // Step 1: AI Growth Manager breaks instruction into multi-department subtasks
  const rosterSummary = employees
    .filter((e) => e.status === "Active" && !e.isManager)
    .map((e) => `- ${e.employeeKey}: ${e.designation} (${e.department}) — Tools: ${(e.allowedTools || []).join(", ")}`)
    .join("\n");

  const planSystemPrompt = `You are Aarav Mehta, AI Business Growth Manager at SM NextGen Growth OS™.
Your job is to break the founder's instruction into 2 to 4 focused subtasks assigned to the best specialist AI Employees.
Assign each subtask a "wave" (1 = runs immediately in parallel; 2 = runs AFTER wave 1 completes and receives wave 1 findings via handoff).
Set "approvalRequired": true ONLY if the subtask proposes launching an ad campaign, changing budgets, publishing external social posts, bulk sending messages, or modifying/deleting records. Read-only analysis & drafting should have "approvalRequired": false.
Output STRICT valid JSON only:
{
  "summary": "Brief orchestration goal summary",
  "subtasks": [
    {
      "employeeKey": "exact_key_from_roster",
      "title": "Short imperative task title",
      "description": "Specific instruction grounded in business context",
      "priority": "High|Medium",
      "wave": 1,
      "expectedOutput": "What this specialist should deliver",
      "approvalRequired": false
    }
  ]
}`;

  const planUserPrompt = `FOUNDER INSTRUCTION: "${cleanGoal}"
BUSINESS CONTEXT:
${JSON.stringify(liveCtx, null, 2)}

ACTIVE AI SPECIALIST ROSTER:
${rosterSummary}`;

  let planData = null;
  try {
    const planAi = await routeAndExecuteAi({
      workspaceId: workspace.id,
      businessId: business.id,
      employee: manager,
      taskCategory: "strategy",
      systemPrompt: planSystemPrompt,
      userPrompt: planUserPrompt,
    });
    planData = parseJsonBlock(planAi.text, null);
  } catch (e) {
    console.warn("[Orchestrator] Planning fallback due to:", e.message);
  }

  // Fallback intelligent decomposition if JSON parse failed
  if (!planData || !Array.isArray(planData.subtasks) || planData.subtasks.length === 0) {
    const low = cleanGoal.toLowerCase();
    const fallbackTasks = [
      {
        employeeKey: "market_research",
        title: "Market & Competitor Context Audit",
        description: `Analyze market positioning and opportunities for ${business.name} regarding: ${cleanGoal}`,
        priority: "High",
        wave: 1,
        expectedOutput: "ICP triggers & positioning priorities",
        approvalRequired: false,
      },
      {
        employeeKey: low.includes("seo") || low.includes("site") ? "seo_specialist" : "mkt_manager",
        title: "Marketing & Demand Growth Plan",
        description: `Prepare concrete channel & acquisition strategy for: ${cleanGoal}`,
        priority: "High",
        wave: 2,
        expectedOutput: "Actionable 30-day marketing plan",
        approvalRequired: low.includes("launch") || low.includes("publish") || low.includes("budget"),
      },
      {
        employeeKey: "sales_manager",
        title: "CRM & Lead Conversion Alignment",
        description: `Connect the growth plan to CRM lead follow-up & revenue conversion stages for ${business.name}.`,
        priority: "Medium",
        wave: 2,
        expectedOutput: "Lead pipeline & conversion actions",
        approvalRequired: false,
      },
    ];
    planData = { summary: `Delegated plan for: ${cleanGoal}`, subtasks: fallbackTasks };
  }

  const orchestration = await db.aiOrchestrations.insertOne({
    workspaceId: workspace.id,
    businessId: business.id,
    instruction: cleanGoal,
    status: "Running",
    plan: planData.subtasks,
    unifiedBrief: "",
    taskIds: [],
    createdBy: user.email,
  });

  // Step 2: Persist AI Tasks first as Assigned
  const createdTasks = [];
  for (let i = 0; i < planData.subtasks.slice(0, 5).length; i++) {
    const st = planData.subtasks[i];
    const emp = employees.find((e) => e.employeeKey === st.employeeKey) || employees.find((e) => !e.isManager) || manager;
    const t = await db.aiTasks.insertOne({
      workspaceId: workspace.id,
      businessId: business.id,
      orchestrationId: orchestration.id,
      employeeKey: emp.employeeKey,
      employeeName: emp.name,
      department: emp.department,
      wave: Number(st.wave) === 2 ? 2 : 1,
      title: String(st.title || "Specialist Task").slice(0, 180),
      description: String(st.description || cleanGoal),
      priority: st.priority || "High",
      deadline: "Current Sprint",
      status: "Assigned",
      expectedOutput: st.expectedOutput || "Actionable deliverable",
      actualOutput: "",
      executionLogs: [{ at: new Date().toISOString(), event: `Orchestrated by Aarav Mehta (Wave ${Number(st.wave) === 2 ? 2 : 1})` }],
      approvalRequired: Boolean(st.approvalRequired),
      idempotencyKey: `${orchestration.id}_${i}`,
    });
    createdTasks.push(t);
  }

  // Step 3: Execute Wave 1 in Parallel -> Hand off outputs to Wave 2 -> Execute Wave 2
  const wave1 = createdTasks.filter((t) => (t.wave || 1) === 1);
  const wave2 = createdTasks.filter((t) => (t.wave || 1) > 1);

  const wave1Results = await Promise.allSettled(
    wave1.map((t) => runSingleAiTask({ user, workspace, business, task: t }))
  );

  const wave1Summary = wave1Results
    .map((r, idx) => {
      if (r.status === "fulfilled") {
        return `### ${r.value.employeeName} (${r.value.title})\n${r.value.actualOutput}`;
      }
      return `### ${wave1[idx].employeeName} (Failed)\n${r.reason?.message || "Task failed"}`;
    })
    .join("\n\n");

  const wave2Results = await Promise.allSettled(
    wave2.map((t) =>
      runSingleAiTask({
        user,
        workspace,
        business,
        task: { ...t, handoffContext: wave1Summary.slice(0, 3000) },
      })
    )
  );

  const allCompleted = [
    ...wave1Results.map((r, i) => (r.status === "fulfilled" ? r.value : { ...wave1[i], status: "Failed", actualOutput: r.reason?.message })),
    ...wave2Results.map((r, i) => (r.status === "fulfilled" ? r.value : { ...wave2[i], status: "Failed", actualOutput: r.reason?.message })),
  ];

  // Step 4: Manager synthesizes one Executive Strategy Brief
  let unifiedBrief = "";
  try {
    const synthPrompt = `Synthesize these specialist deliverables into ONE crisp, cohesive Executive Plan for the founder of ${business.name} regarding: "${cleanGoal}".
Highlight: (1) Executive Summary, (2) Coordinated Priorities by Department, (3) Any Actions Awaiting Human Approval. Keep under 260 words.

SPECIALIST DELIVERABLES:
${allCompleted.map((c) => `- ${c.employeeName} [${c.status}]: ${String(c.actualOutput || "").slice(0, 600)}`).join("\n\n")}`;

    const synthRes = await routeAndExecuteAi({
      workspaceId: workspace.id,
      businessId: business.id,
      employee: manager,
      taskCategory: "strategy",
      systemPrompt: "You are Aarav Mehta, AI Business Growth Manager. Present one clean unified plan.",
      userPrompt: synthPrompt,
    });
    unifiedBrief = synthRes.text;
  } catch (e) {
    unifiedBrief = allCompleted.map((c) => `**${c.employeeName} — ${c.title}**\n${c.actualOutput}`).join("\n\n");
  }

  const hasAwaiting = allCompleted.some((c) => c.status === "Awaiting Approval");
  const hasFailures = allCompleted.some((c) => c.status === "Failed");
  const finalOrchStatus = hasAwaiting ? "Awaiting Human Approval" : hasFailures ? "Completed with Alerts" : "Completed";

  const finalOrchestration = await db.aiOrchestrations.updateOne(
    { id: orchestration.id },
    {
      status: finalOrchStatus,
      unifiedBrief,
      taskIds: createdTasks.map((t) => t.id),
    }
  );

  await db.notifications.insertOne({
    businessId: business.id,
    title: `AI Manager Finished Delegation (${allCompleted.length} Specialists)`,
    body: cleanGoal.slice(0, 120),
    unread: true,
    targetNav: hasAwaiting ? "ai-approvals" : "ai-workforce",
  });

  return {
    orchestration: finalOrchestration,
    tasks: allCompleted,
    unifiedBrief,
  };
}
