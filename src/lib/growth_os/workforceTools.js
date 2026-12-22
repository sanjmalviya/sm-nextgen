// Application-Side Permission-Checked Tools & Human Approval Governance Executor
// AI Employees NEVER directly touch the database — every action flows through here with tenant & policy validation.
import db from "./db";
import { TOOL_CATALOG, DEFAULT_APPROVAL_POLICIES } from "./workforceCatalog";
import { scanLiveWebsite } from "./agentEngine";

export async function isApprovalRequired(workspaceId, actionType) {
  const toolMeta = TOOL_CATALOG.find((t) => t.id === actionType);
  if (!toolMeta || !toolMeta.approvalRequired) return false;
  const policy = await db.aiApprovalPolicies.findOne({ workspaceId });
  const rules = policy?.rules || DEFAULT_APPROVAL_POLICIES;
  // Default true for sensitive actions unless explicitly relaxed
  return rules[actionType] !== false;
}

// Validate user, workspace tenant, and employee tool permissions before execution
export async function executeAuthorizedTool({
  user,
  workspace,
  business,
  employee,
  toolId,
  params = {},
  taskId = null,
}) {
  if (!user || !workspace || !business || !employee) {
    throw new Error("Unauthorized tool invocation context.");
  }
  if (business.workspaceId !== workspace.id) {
    throw new Error("Tenant isolation violation blocked.");
  }

  const allowed = employee.allowedTools || [];
  if (!allowed.includes(toolId)) {
    throw new Error(`Permission Denied: ${employee.name} does not have authorization for tool "${toolId}".`);
  }

  // Intercept sensitive external/financial/bulk tools behind Human Approval Gate
  if (await isApprovalRequired(workspace.id, toolId)) {
    const toolMeta = TOOL_CATALOG.find((t) => t.id === toolId);
    const approval = await db.aiApprovals.insertOne({
      workspaceId: workspace.id,
      businessId: business.id,
      taskId,
      employeeKey: employee.employeeKey || employee.agentKey,
      employeeName: `${employee.name} (${employee.designation})`,
      actionType: toolId,
      title: params.title || `${toolMeta?.name || toolId} requested by ${employee.name}`,
      summary: params.summary || `Prepared action awaiting explicit human approval.`,
      payload: params.payload || params,
      status: "Pending Approval",
    });

    await db.notifications.insertOne({
      businessId: business.id,
      title: `Approval Required: ${approval.title}`,
      body: `${employee.name} prepared "${toolMeta?.name || toolId}" for your review.`,
      unread: true,
      targetNav: "ai-approvals",
    });

    return {
      status: "AWAITING_APPROVAL",
      approvalId: approval.id,
      approval,
      message: `Staged for human approval: ${approval.title}`,
    };
  }

  // Execute safe read-only or internal workspace tool
  switch (toolId) {
    case "read_business_profile": {
      const memories = await db.aiMemory.find({ workspaceId: workspace.id });
      const scopes = employee.knowledgeScopes || [];
      const authorizedMem = memories.filter(
        (m) =>
          (m.scope === "shared" && (scopes.length === 0 || scopes.includes(m.category))) ||
          (m.scope === "employee" && m.employeeKey === (employee.employeeKey || employee.agentKey))
      );
      return {
        status: "EXECUTED",
        data: {
          business: {
            name: business.name,
            category: business.category,
            city: business.city,
            website: business.website,
            phone: business.phone,
            services: business.services,
            primaryGoal: business.primaryGoal,
            googleConnected: business.googleConnected,
          },
          memories: authorizedMem.slice(0, 12),
        },
      };
    }

    case "read_crm_leads": {
      const leads = await db.leads.find({ businessId: business.id });
      return {
        status: "EXECUTED",
        data: {
          total: leads.length,
          openValue: leads.filter((l) => l.stage !== "Won").reduce((s, l) => s + (Number(l.value) || 0), 0),
          wonValue: leads.filter((l) => l.stage === "Won").reduce((s, l) => s + (Number(l.value) || 0), 0),
          recentLeads: leads.slice(-10).reverse(),
        },
      };
    }

    case "read_marketing_analytics": {
      const [campaigns, metrics] = await Promise.all([
        db.campaigns.find({ businessId: business.id }),
        db.metricsSnapshots.find({ businessId: business.id }),
      ]);
      return {
        status: "EXECUTED",
        data: {
          campaignsCount: campaigns.length,
          totalSpend: campaigns.reduce((s, c) => s + (Number(c.spend) || 0), 0),
          campaigns: campaigns.slice(-8),
          latestMetrics: metrics[metrics.length - 1] || null,
        },
      };
    }

    case "read_reviews_feedback": {
      const [reviews, feedbacks] = await Promise.all([
        db.reviews.find({ businessId: business.id }),
        db.feedbacks.find({ businessId: business.id }),
      ]);
      return {
        status: "EXECUTED",
        data: {
          totalReviews: reviews.length,
          unanswered: reviews.filter((r) => r.status === "UNANSWERED" || !r.response).length,
          recentReviews: reviews.slice(-6),
          recentFeedbacks: feedbacks.slice(-6),
        },
      };
    }

    case "scan_live_website": {
      const url = params.url || business.website;
      if (!url) return { status: "EXECUTED", data: { note: "No website URL configured for this business." } };
      try {
        const scan = await scanLiveWebsite(url);
        return { status: "EXECUTED", data: scan };
      } catch (e) {
        return { status: "EXECUTED", data: { error: `Website scan could not reach ${url}: ${e.message}` } };
      }
    }

    case "read_seo_competitors": {
      const [keywords, competitors, audits] = await Promise.all([
        db.keywords.find({ businessId: business.id }),
        db.competitors.find({ businessId: business.id }),
        db.audits.find({ businessId: business.id }),
      ]);
      return {
        status: "EXECUTED",
        data: {
          keywords: keywords.slice(-10),
          competitors: competitors.slice(-8),
          latestAuditScore: audits[audits.length - 1]?.score ?? null,
        },
      };
    }

    case "create_internal_task": {
      const t = await db.tasks.insertOne({
        businessId: business.id,
        title: String(params.title || "AI Recommended Growth Action").slice(0, 200),
        category: params.category || employee.department || "Growth",
        priority: params.priority || "MEDIUM",
        status: "PENDING",
        due: params.due || "This Week",
        impact: params.impact || "+Growth Impact",
        notes: params.notes || `Created by ${employee.name}`,
      });
      return { status: "EXECUTED", data: { createdTaskId: t.id, title: t.title } };
    }

    case "draft_social_post": {
      const p = await db.posts.insertOne({
        businessId: business.id,
        title: String(params.title || "AI Drafted Post").slice(0, 180),
        content: String(params.content || "Draft content"),
        platform: params.platform || "Google Business Post",
        status: "DRAFT",
        cta: params.cta || "Learn More",
      });
      return { status: "EXECUTED", data: { draftPostId: p.id, status: "DRAFT" } };
    }

    case "draft_whatsapp_message": {
      return { status: "EXECUTED", data: { draftedMessage: params.message || "", status: "INTERNAL_DRAFT" } };
    }

    case "write_shared_memory": {
      if (!params.title || !params.content) {
        return { status: "EXECUTED", data: { skipped: true } };
      }
      const m = await db.aiMemory.insertOne({
        workspaceId: workspace.id,
        businessId: business.id,
        employeeKey: params.scope === "employee" ? (employee.employeeKey || employee.agentKey) : null,
        scope: params.scope === "employee" ? "employee" : "shared",
        category: params.category || "Marketing Strategy",
        title: String(params.title).slice(0, 180),
        content: String(params.content).slice(0, 2500),
        createdBy: employee.name,
      });
      return { status: "EXECUTED", data: { memoryId: m.id, title: m.title } };
    }

    default:
      return { status: "EXECUTED", data: { note: `Tool ${toolId} handled.` } };
  }
}

// Execute an approved sensitive action AFTER explicit human review
export async function executeApprovedAction({ approval, user, workspace, business, reviewNote = "" }) {
  if (!approval || approval.workspaceId !== workspace.id) {
    throw new Error("Unauthorized approval target.");
  }
  if (approval.status !== "Pending Approval") {
    throw new Error(`Approval already ${approval.status}.`);
  }

  const p = approval.payload || {};
  let executionResult = "Approved & recorded cleanly.";

  switch (approval.actionType) {
    case "publish_social_post": {
      const post = await db.posts.insertOne({
        businessId: business.id,
        title: String(p.title || approval.title).slice(0, 180),
        content: String(p.content || approval.summary || "Published campaign update"),
        platform: p.platform || "Google Business Post",
        status: "Published",
        publishedAt: new Date().toISOString(),
      });
      executionResult = `Published post "${post.title}" to Social & GBP Calendar (ID: ${post.id}).`;
      break;
    }

    case "launch_ad_campaign": {
      const spend = Number(p.spend) || 15000;
      const camp = await db.campaigns.insertOne({
        businessId: business.id,
        name: p.name || approval.title,
        channel: p.channel || "Meta Ads",
        status: "Active",
        spend,
        leads: 0,
        revenue: 0,
        cpl: 0,
        roas: "New",
      });
      executionResult = `Launched campaign "${camp.name}" (${camp.channel}, Budget ₹${spend.toLocaleString("en-IN")}).`;
      break;
    }

    case "update_ad_budget": {
      if (p.campaignId) {
        await db.campaigns.updateOne(
          { id: p.campaignId, businessId: business.id },
          { spend: Number(p.newSpend) || 0 }
        );
      }
      executionResult = `Ad budget adjustment approved (${approval.summary}).`;
      break;
    }

    case "send_bulk_whatsapp": {
      await db.notifications.insertOne({
        businessId: business.id,
        title: `Approved Broadcast Queued: ${approval.title}`,
        body: `Human reviewer ${user.name} approved bulk WhatsApp message template.`,
        unread: true,
        targetNav: "whatsapp",
      });
      executionResult = `Bulk WhatsApp message campaign marked approved by ${user.name}.`;
      break;
    }

    case "send_external_email":
    case "bulk_modify_leads":
    case "financial_commitment":
    case "delete_important_record":
    default: {
      await db.aiMemory.insertOne({
        workspaceId: workspace.id,
        businessId: business.id,
        scope: "shared",
        category: "Approved Decisions",
        title: `Approved: ${approval.title}`,
        content: `${approval.summary}\nReviewer Note: ${reviewNote || "Approved by human operator"}`,
        createdBy: user.name,
      });
      executionResult = `Action "${approval.actionType}" approved by ${user.name} and logged into Approved Decisions memory.`;
      break;
    }
  }

  const now = new Date().toISOString();
  const updatedApproval = await db.aiApprovals.updateOne(
    { id: approval.id },
    {
      status: "Approved & Executed",
      reviewerName: user.name,
      reviewerEmail: user.email,
      reviewNote: reviewNote || executionResult,
      reviewedAt: now,
      executedAt: now,
    }
  );

  if (approval.taskId) {
    const task = await db.aiTasks.findOne({ id: approval.taskId });
    if (task) {
      await db.aiTasks.updateOne(
        { id: task.id },
        {
          status: "Completed",
          actualOutput: `${task.actualOutput || ""}\n\n[Approved & Executed]: ${executionResult}`,
          executionLogs: [
            ...(task.executionLogs || []),
            { at: now, event: `Approved by ${user.name}: ${executionResult}` },
          ],
        }
      );
    }
  }

  return updatedApproval;
}
