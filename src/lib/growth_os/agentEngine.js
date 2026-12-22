// Live Section-Wise AI Agents & AI Employees Engine + Live URL Scanner
import { getAiClient } from "./aiService";
import db from "./db";

export const DEFAULT_SECTION_AGENTS = [
  {
    agentKey: "overview",
    name: "Aarav — Chief Growth Strategist",
    role: "Executive Strategy & Command Center AI",
    section: "Overview & Command Center",
    status: "Active",
    instructions: "Analyze KPI velocity, lead funnel conversion bottlenecks, and surface highest-ROI weekly executive priorities.",
    defaultPrompt: "Run a complete executive growth brief across our KPIs, active leads, conversion rate, and priority bottlenecks.",
  },
  {
    agentKey: "growth_seo",
    name: "Vikram — Local SEO & Audit Engineer",
    role: "Google Business Profile & Technical SEO AI",
    section: "Growth Score, SEO & Website",
    status: "Active",
    instructions: "Inspect Google Business Profile signals, local keyword rankings, competitor gaps, and website conversion readiness.",
    defaultPrompt: "Analyze our 24-Point Growth Score gaps, local keywords, and recommend 3 immediate Maps 3-Pack wins.",
  },
  {
    agentKey: "marketing_social",
    name: "Riya — Creative Content & Ads Director",
    role: "Reels, Google Posts & Paid Ads AI",
    section: "AI Marketing Studio, Social & Ads",
    status: "Active",
    instructions: "Draft high-converting local ad copy, Instagram Reels scripts, Google posts, and campaign optimization actions.",
    defaultPrompt: "Create a ready-to-publish weekly marketing campaign plan and Google Business Post aligned with our active goal.",
  },
  {
    agentKey: "sales_crm",
    name: "Kabir — CRM & WhatsApp Revenue Agent",
    role: "Lead Qualification & Deal Closing AI",
    section: "Leads, CRM Pipeline & WhatsApp",
    status: "Active",
    instructions: "Prioritize open pipeline deals, draft personalized WhatsApp follow-ups, and prevent enquiry response delays.",
    defaultPrompt: "Audit all pending CRM leads by stage and write ready-to-send personalized WhatsApp follow-up messages.",
  },
  {
    agentKey: "reputation_gbp",
    name: "Neha — Reputation & CX Specialist",
    role: "Review Autopilot & Customer Feedback AI",
    section: "GBP, Reviews & Customer Feedback",
    status: "Active",
    instructions: "Monitor incoming customer reviews and feedback sentiment, craft warm responses, and grow 5-star review velocity.",
    defaultPrompt: "Review recent customer feedback and propose targeted responses plus a campaign to improve rating velocity.",
  },
  {
    agentKey: "automation_ops",
    name: "Dev — RevOps Automation Engineer",
    role: "Workflows, Triggers & Notifications AI",
    section: "Automation Center & Workflows",
    status: "Active",
    instructions: "Design, verify, and execute multi-step CRM, WhatsApp, and notification automation workflows.",
    defaultPrompt: "Evaluate our active automation workflows and recommend the highest-leverage time-saving workflow improvement.",
  },
  {
    agentKey: "intelligence_bi",
    name: "Meera — Revenue & BI Analyst",
    role: "Channel Attribution, CAC & ROAS AI",
    section: "Growth, Marketing & Sales Analytics",
    status: "Active",
    instructions: "Compute channel ROI, lead-to-win efficiency, pipeline forecast, and clear commercial performance reports.",
    defaultPrompt: "Generate a commercial BI attribution summary comparing ad spend, cost per lead, and revenue efficiency.",
  },
];

// Ensure every business workspace has all 7 section AI Employees provisioned in DB
export async function ensureSectionAgentsForBusiness(businessId) {
  const existing = await db.aiEmployees.find({ businessId });
  if (existing.length >= DEFAULT_SECTION_AGENTS.length) {
    return existing;
  }
  const existingKeys = new Set(existing.map((e) => e.agentKey));
  const created = [...existing];
  for (const def of DEFAULT_SECTION_AGENTS) {
    if (!existingKeys.has(def.agentKey)) {
      const rec = await db.aiEmployees.insertOne({
        businessId,
        agentKey: def.agentKey,
        name: def.name,
        role: def.role,
        section: def.section,
        status: def.status,
        instructions: def.instructions,
        defaultPrompt: def.defaultPrompt,
        tasksDone: 0,
        lastRunAt: null,
        lastOutput: "",
      });
      created.push(rec);
    }
  }
  return created;
}

// Run a single AI Employee or custom section AI prompt against REAL workspace DB data + Gemini AI
export async function executeSectionAgent({ business, agentKey, customTask, userInstructions }) {
  const employees = await ensureSectionAgentsForBusiness(business.id);
  const agent =
    employees.find((e) => e.agentKey === agentKey) ||
    employees[0] ||
    DEFAULT_SECTION_AGENTS[0];

  // Gather live DB context for this workspace
  const [leads, campaigns, keywords, reviews, tasks, posts, audits] = await Promise.all([
    db.leads.find({ businessId: business.id }),
    db.campaigns.find({ businessId: business.id }),
    db.keywords.find({ businessId: business.id }),
    db.reviews.find({ businessId: business.id }),
    db.tasks.find({ businessId: business.id }),
    db.posts.find({ businessId: business.id }),
    db.audits.find({ businessId: business.id }),
  ]);

  const latestAudit = audits.length > 0 ? audits[audits.length - 1] : null;
  const openLeads = leads.filter((l) => l.stage !== "Won");
  const wonRevenue = leads.filter((l) => l.stage === "Won").reduce((s, l) => s + (Number(l.value) || 0), 0);
  const pipelineValue = openLeads.reduce((s, l) => s + (Number(l.value) || 0), 0);
  const unansweredReviews = reviews.filter((r) => r.status === "UNANSWERED" || !r.response);

  const liveContextSummary = {
    businessName: business.name,
    category: business.category,
    city: business.city,
    website: business.website || "Not configured",
    primaryGoal: business.primaryGoal || "Grow qualified inbound leads and revenue",
    googleConnected: Boolean(business.googleConnected),
    auditScore: latestAudit?.score ?? 0,
    totalLeads: leads.length,
    openPipelineValueINR: pipelineValue,
    closedWonRevenueINR: wonRevenue,
    topLeads: leads.slice(0, 5).map((l) => `${l.name} (${l.stage}, Rs.${l.value || 0}, ${l.source})`),
    activeCampaigns: campaigns.map((c) => `${c.name} [${c.channel}] Spend:${c.spend} Leads:${c.leads} Status:${c.status}`),
    trackedKeywords: keywords.slice(0, 6).map((k) => `"${k.term}" (Rank #${k.rank}, Vol:${k.volume})`),
    totalReviews: reviews.length,
    unansweredReviewsCount: unansweredReviews.length,
    pendingTasksCount: tasks.filter((t) => t.status !== "COMPLETED").length,
    socialPostsCount: posts.length,
  };

  const taskPrompt = (customTask || agent.defaultPrompt || "").trim();
  const directive = (userInstructions || agent.instructions || "").trim();

  const client = getAiClient();
  let outputText = "";
  let source = "deterministic-grounded";
  let modelUsed = null;

  if (client) {
    const prompt = `You are "${agent.name}" (${agent.role}) managing the "${agent.section}" department inside SM NextGen Growth OS™.

CUSTOM AGENT DIRECTIVE:
${directive}

LIVE WORKSPACE TELEMETRY (GROUND TRUTH — DO NOT INVENT NUMBERS NOT IN THIS CONTEXT):
${JSON.stringify(liveContextSummary, null, 2)}

ASSIGNED TASK:
${taskPrompt}

RULES:
1. Reference ONLY facts and numbers visible in LIVE WORKSPACE TELEMETRY (or explicitly note when something has 0 entries so the user knows to add real data).
2. Write crisp, practical, executive output with clear numbered next actions.
3. Keep response concise (under 240 words), structured cleanly with headings/bullets, no generic filler.`;

    try {
      const res = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      if (res?.text) {
        outputText = res.text.trim();
        source = "gemini-ai";
        modelUsed = "gemini-2.5-flash";
      }
    } catch (e1) {
      try {
        const res2 = await client.models.generateContent({
          model: "gemini-2.5-flash-lite",
          contents: prompt,
        });
        if (res2?.text) {
          outputText = res2.text.trim();
          source = "gemini-ai";
          modelUsed = "gemini-2.5-flash-lite";
        }
      } catch (e2) {
        console.warn("[AgentEngine] Gemini fallback warning:", e2.message);
      }
    }
  }

  if (!outputText) {
    outputText = `${agent.name} — Live Analysis for ${business.name}\n\n• Workspace Status: ${leads.length} tracked leads (₹${pipelineValue.toLocaleString("en-IN")} open pipeline), ${campaigns.length} campaigns, ${keywords.length} keywords, ${reviews.length} reviews (${unansweredReviews.length} pending reply), Audit Score ${latestAudit?.score ?? 0}/100.\n• Immediate Priority for ${agent.section}: Focus on high-intent open leads and complete missing growth items in this section.`;
  }

  const nowIso = new Date().toISOString();

  // Persist Agent Run Log & increment tasksDone
  const runRecord = await db.agentRuns.insertOne({
    businessId: business.id,
    agentKey: agent.agentKey,
    employeeName: agent.name,
    section: agent.section,
    prompt: taskPrompt,
    output: outputText,
    source,
    model: modelUsed || "grounded-fallback",
    status: "COMPLETED",
  });

  if (agent.id) {
    await db.aiEmployees.updateOne(
      { id: agent.id },
      {
        tasksDone: (Number(agent.tasksDone) || 0) + 1,
        lastRunAt: nowIso,
        lastOutput: outputText,
      }
    );
  }

  // Push Notification entry in DB so Notifications section reflects live agent activity
  await db.notifications.insertOne({
    businessId: business.id,
    title: `${agent.name} completed task`,
    body: outputText.split("\n").find((l) => l.trim().length > 10)?.slice(0, 140) || "New section report generated.",
    unread: true,
    targetNav: agentKey === "overview" ? "dashboard" : agentKey === "growth_seo" ? "growth-score" : agentKey === "marketing_social" ? "ai-marketing" : agentKey === "sales_crm" ? "crm-pipeline" : agentKey === "reputation_gbp" ? "reputation" : agentKey === "automation_ops" ? "workflow-builder" : "growth-analytics",
  });

  return { agent, runRecord, output: outputText, source, model: modelUsed };
}

// Live HTTP Website Technical & Conversion Scanner (zero fake metrics!)
export async function scanLiveWebsite(targetUrl) {
  let cleanUrl = (targetUrl || "").trim();
  if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
    cleanUrl = "https://" + cleanUrl;
  }

  const parsedUrl = new URL(cleanUrl);
  const startMs = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  let html = "";
  let statusCode = 0;
  let finalUrl = cleanUrl;

  try {
    const res = await fetch(cleanUrl, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "SMNextGen-GrowthOS-Auditor/1.0 (+https://www.smnextgen.com)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    statusCode = res.status;
    finalUrl = res.url || cleanUrl;
    html = await res.text();
  } finally {
    clearTimeout(timeout);
  }

  const latencyMs = Date.now() - startMs;
  const isHttps = finalUrl.startsWith("https://");

  const decodeEntities = (s) =>
    (s || "")
      .replace(/&amp;/g, "&")
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&ndash;/g, "–")
      .replace(/&mdash;/g, "—")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]) : "";

  const metaDescMatch =
    html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i);
  const metaDescription = metaDescMatch ? decodeEntities(metaDescMatch[1]) : "";

  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  const h1Text = h1Matches[0] ? decodeEntities(h1Matches[0].replace(/<[^>]+>/g, " ")) : "";

  const hasViewport = /<meta[^>]*name=["']viewport["']/i.test(html);
  const hasCanonical = /<link[^>]*rel=["']canonical["']/i.test(html);
  const hasSchema = /application\/ld\+json/i.test(html);
  const hasWhatsApp = /wa\.me\/|whatsapp/i.test(html);
  const hasTelLink = /href=["']tel:/i.test(html);
  const hasForm = /<form\b/i.test(html);
  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const imgsWithAlt = imgTags.filter((tag) => /alt=["'][^"']+["']/i.test(tag)).length;

  // Compute deterministic scores out of 100
  const speedScore = latencyMs < 700 ? 95 : latencyMs < 1400 ? 85 : latencyMs < 2500 ? 72 : 55;
  const seoScore =
    (isHttps ? 20 : 0) +
    (title.length >= 15 ? 25 : title.length > 0 ? 12 : 0) +
    (metaDescription.length >= 40 ? 20 : metaDescription.length > 0 ? 10 : 0) +
    (h1Matches.length === 1 ? 15 : h1Matches.length > 1 ? 8 : 0) +
    (hasCanonical ? 10 : 0) +
    (hasSchema ? 10 : 0);
  const mobileScore = (hasViewport ? 65 : 20) + (speedScore >= 80 ? 35 : 20);
  const conversionScore =
    (hasForm ? 35 : 0) +
    (hasWhatsApp ? 25 : 0) +
    (hasTelLink ? 20 : 0) +
    (h1Text.length > 10 ? 20 : 0);

  const overallScore = Math.round((speedScore + seoScore + mobileScore + conversionScore) / 4);

  const findings = [
    {
      label: "HTTPS Security & HTTP Status",
      score: isHttps && statusCode < 400 ? 100 : 40,
      status: isHttps ? `SSL Active · HTTP ${statusCode}` : `Not HTTPS · HTTP ${statusCode}`,
      ok: isHttps && statusCode < 400,
    },
    {
      label: "Response Latency & Speed",
      score: speedScore,
      status: `TTFB / Fetch completed in ${latencyMs} ms (${Math.round(html.length / 1024)} KB HTML)`,
      ok: speedScore >= 75,
    },
    {
      label: "Meta Title, Description & Schema",
      score: seoScore,
      status: title
        ? `Title (${title.length} chars) · Meta Desc (${metaDescription.length} chars) · Schema: ${hasSchema ? "Yes" : "Missing"}`
        : "Title tag missing",
      ok: seoScore >= 75,
    },
    {
      label: "Mobile & Conversion Readiness",
      score: conversionScore,
      status: `Forms: ${hasForm ? "Yes" : "No"} · WhatsApp CTA: ${hasWhatsApp ? "Yes" : "No"} · Tel Link: ${hasTelLink ? "Yes" : "No"}`,
      ok: conversionScore >= 60,
    },
  ];

  // Optional Gemini UX recommendations on real HTML signals
  let aiRecommendations = "";
  const client = getAiClient();
  if (client) {
    try {
      const prompt = `Analyze these REAL website scan facts for ${finalUrl} and give 3 high-impact conversion & SEO fixes in bullet points (under 110 words):
- HTTP Status: ${statusCode}, Latency: ${latencyMs}ms, HTTPS: ${isHttps}
- Title: "${title}"
- Meta Description: "${metaDescription}"
- H1 (${h1Matches.length} found): "${h1Text}"
- Viewport Meta: ${hasViewport}, Canonical: ${hasCanonical}, JSON-LD Schema: ${hasSchema}
- Images with alt: ${imgsWithAlt}/${imgTags.length}
- Contact Form: ${hasForm}, WhatsApp Link: ${hasWhatsApp}, Tel Link: ${hasTelLink}`;
      const res = await client.models.generateContent({ model: "gemini-2.5-flash", contents: prompt });
      if (res?.text) aiRecommendations = res.text.trim();
    } catch (e) {}
  }

  return {
    url: finalUrl,
    hostname: parsedUrl.hostname,
    statusCode,
    latencyMs,
    overallScore,
    speedScore,
    seoScore,
    mobileScore,
    conversionScore,
    meta: { title, metaDescription, h1Text, h1Count: h1Matches.length, hasViewport, hasCanonical, hasSchema, imgsTotal: imgTags.length, imgsWithAlt },
    findings,
    aiRecommendations,
    scannedAt: new Date().toISOString(),
  };
}
