import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { ensureSectionAgentsForBusiness } from "@/lib/growth_os/agentEngine";

// Initial starter automation & WhatsApp workflows per newly created business (real persistent records in DB)
async function ensureWorkspaceCollections(business, workspace) {
  const bId = business.id;
  const [
    employees,
    existingWa,
    existingRules,
    existingWorkflows,
    existingIntg,
    existingNotifs,
    existingTeam,
  ] = await Promise.all([
    ensureSectionAgentsForBusiness(bId),
    db.whatsappFlows.find({ businessId: bId }),
    db.automations.find({ businessId: bId }),
    db.workflows.find({ businessId: bId }),
    db.integrations.find({ workspaceId: workspace.id }),
    db.notifications.find({ businessId: bId }),
    db.teamMembers.find({ workspaceId: workspace.id }),
  ]);

  let whatsappFlows = existingWa;
  if (whatsappFlows.length === 0) {
    const defs = [
      { name: "Instant Enquiry Auto-Reply", desc: "Greets new website & ad leads immediately with AI qualification.", active: true, triggerCount: 0, avgTime: "AI Ready" },
      { name: "AI Lead Qualification Flow", desc: "Qualifies requirement, timeline, and logs qualified deals into CRM.", active: true, triggerCount: 0, avgTime: "AI Ready" },
      { name: "Consultation Reminder", desc: "Sends scheduled reminder prior to booked consultation calls.", active: false, triggerCount: 0, avgTime: "Auto" },
      { name: "Post-Service Google Review Request", desc: "Requests verified Google Maps review after deal completion.", active: false, triggerCount: 0, avgTime: "24h" },
    ];
    whatsappFlows = await Promise.all(defs.map((d) => db.whatsappFlows.insertOne({ businessId: bId, ...d })));
  }

  let automations = existingRules;
  if (automations.length === 0) {
    const rDefs = [
      { name: "Instant AI Lead Qualification Notification", trigger: "New Lead Added to CRM", action: "Draft Personalized Outreach + Create Task", active: true, runs: 0 },
      { name: "5-Star Review AI Reply Preparation", trigger: "New Unanswered Google Review", action: "Generate AI Draft + Alert Reputation Agent", active: true, runs: 0 },
      { name: "Weekly Executive Growth Brief", trigger: "Manual / Weekly Trigger", action: "Run All 7 Section AI Employees & Compile Report", active: true, runs: 0 },
    ];
    automations = await Promise.all(rDefs.map((r) => db.automations.insertOne({ businessId: bId, ...r })));
  }

  let workflows = existingWorkflows;
  if (workflows.length === 0) {
    const wf = await db.workflows.insertOne({
      businessId: bId,
      name: "Inbound Lead to AI Qualification & CRM Pipeline",
      active: true,
      runs: 0,
      steps: [
        { id: "st-1", type: "Trigger", label: "New Lead Captured in CRM", detail: "Checks latest open lead in database" },
        { id: "st-2", type: "AI Step", label: "Kabir AI drafts personalized WhatsApp follow-up", detail: "Calls Google Gemini AI on lead note" },
        { id: "st-3", type: "Task Sync", label: "Create priority follow-up task + Notification", detail: "Writes real task & alert to database" },
      ],
    });
    workflows = [wf];
  }

  if (existingTeam.length === 0) {
    const existingOwner = await db.users.findOne({ id: workspace.ownerId });
    await db.teamMembers.insertOne({
      workspaceId: workspace.id,
      name: existingOwner?.name || "Workspace Owner",
      email: existingOwner?.email || "",
      role: "Owner",
      status: "Active",
    });
  }

  if (existingNotifs.length === 0) {
    await db.notifications.insertOne({
      businessId: bId,
      title: `Growth OS™ Live Workspace Active for ${business.name}`,
      body: "All 7 section AI Employees are provisioned and ready to analyze live data.",
      unread: true,
      targetNav: "ai-agents",
    });
  }

  const teamMembers = await db.teamMembers.find({ workspaceId: workspace.id });
  const notifications = await db.notifications.find({ businessId: bId });

  return { employees, whatsappFlows, automations, workflows, notifications, teamMembers, integrations: existingIntg };
}

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    if (!context.isProfileComplete) {
      return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });
    }

    const { business, workspace } = context;
    const bId = business.id;

    const [
      bundle,
      leads,
      campaigns,
      keywords,
      competitors,
      posts,
      metricsSnapshots,
      websiteScans,
      feedbacks,
      agentRuns,
      settings,
    ] = await Promise.all([
      ensureWorkspaceCollections(business, workspace),
      db.leads.find({ businessId: bId }),
      db.campaigns.find({ businessId: bId }),
      db.keywords.find({ businessId: bId }),
      db.competitors.find({ businessId: bId }),
      db.posts.find({ businessId: bId }),
      db.metricsSnapshots.find({ businessId: bId }),
      db.websiteScans.find({ businessId: bId }),
      db.feedbacks.find({ businessId: bId }),
      db.agentRuns.find({ businessId: bId }),
      db.settings.findOne({ businessId: bId }),
    ]);

    const latestMetrics = metricsSnapshots.length > 0 ? metricsSnapshots[metricsSnapshots.length - 1] : null;
    const latestScan = websiteScans.length > 0 ? websiteScans[websiteScans.length - 1] : null;

    return NextResponse.json({
      success: true,
      leads: [...leads].reverse(),
      campaigns: [...campaigns].reverse(),
      keywords: [...keywords].reverse(),
      competitors,
      posts: [...posts].reverse(),
      feedbacks: [...feedbacks].reverse(),
      aiEmployees: bundle.employees,
      agentRuns: [...agentRuns].reverse().slice(0, 30),
      whatsappFlows: bundle.whatsappFlows,
      automations: bundle.automations,
      workflows: bundle.workflows,
      notifications: [...bundle.notifications].reverse(),
      teamMembers: bundle.teamMembers,
      integrations: bundle.integrations,
      metricsSnapshot: latestMetrics,
      latestWebsiteScan: latestScan,
      settings,
    });
  } catch (err) {
    console.error("GET workspace-data error:", err);
    return NextResponse.json({ error: "Failed to load workspace data." }, { status: 500 });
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

    const snapshot = await db.metricsSnapshots.insertOne({
      businessId: business.id,
      monthlyRevenue: Number(body.monthlyRevenue) || 0,
      totalLeads: Number(body.totalLeads) || 0,
      conversionRate: Number(body.conversionRate) || 0,
      adSpend: Number(body.adSpend) || 0,
      roas: Number(body.roas) || 0,
      webTraffic: Number(body.webTraffic) || 0,
      periodLabel: body.periodLabel || "Current Month",
      source: "live_user_entered",
    });

    return NextResponse.json({ success: true, metricsSnapshot: snapshot }, { status: 201 });
  } catch (err) {
    console.error("POST workspace-data metrics error:", err);
    return NextResponse.json({ error: "Failed to save workspace metrics." }, { status: 500 });
  }
}
