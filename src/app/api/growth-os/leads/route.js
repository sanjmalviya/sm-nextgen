import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { getAiClient } from "@/lib/growth_os/aiService";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    if (!context.isProfileComplete) {
      return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });
    }

    const leads = await db.leads.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, leads: [...leads].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch leads." }, { status: 500 });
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

    // Bulk CSV / batch import support
    if (Array.isArray(body.leads)) {
      const inserted = [];
      for (const row of body.leads) {
        if (!row.name) continue;
        const rec = await db.leads.insertOne({
          businessId: business.id,
          name: String(row.name).trim(),
          phone: String(row.phone || "").trim(),
          email: String(row.email || "").trim(),
          source: String(row.source || "CSV Import").trim(),
          stage: String(row.stage || "New Lead").trim(),
          value: Number(row.value) || 0,
          note: String(row.note || "").trim(),
          followUp: String(row.followUp || "Today").trim(),
        });
        inserted.push(rec);
      }
      return NextResponse.json({ success: true, leads: inserted, count: inserted.length }, { status: 201 });
    }

    // AI personalized follow-up generator for an existing lead
    if (body.action === "ai_followup" && body.leadId) {
      const lead = await db.leads.findOne({ id: body.leadId, businessId: business.id });
      if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });

      const client = getAiClient();
      let draft = `Hi ${lead.name}, thank you for connecting with ${business.name} regarding "${lead.note || business.category}". Would you be available for a quick call today so we can share the next steps?`;
      if (client) {
        try {
          const r = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Write a crisp, friendly WhatsApp follow-up message (under 65 words, ready to copy-paste) from ${business.name} (${business.city}) to customer "${lead.name}". Context: Stage=${lead.stage}, Source=${lead.source}, Value=INR ${lead.value}, Note="${lead.note}".`,
          });
          if (r?.text) draft = r.text.trim();
        } catch (e) {}
      }
      return NextResponse.json({ success: true, draft });
    }

    // Create single lead
    if (!body.name || body.name.trim().length < 2) {
      return NextResponse.json({ error: "Lead name is required." }, { status: 400 });
    }

    const newLead = await db.leads.insertOne({
      businessId: business.id,
      name: body.name.trim(),
      phone: (body.phone || "").trim(),
      email: (body.email || "").trim(),
      source: body.source || "Website Form",
      stage: body.stage || "New Lead",
      value: Number(body.value) || 0,
      note: (body.note || "").trim(),
      followUp: body.followUp || "Today",
    });

    await db.notifications.insertOne({
      businessId: business.id,
      title: `New Lead Added: ${newLead.name}`,
      body: `Source: ${newLead.source} · Stage: ${newLead.stage} · Est. Value ₹${Number(newLead.value || 0).toLocaleString("en-IN")}`,
      unread: true,
      targetNav: "crm-pipeline",
    });

    return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
  } catch (err) {
    console.error("POST Leads error:", err);
    return NextResponse.json({ error: "Failed to save lead." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: "Lead ID is required." }, { status: 400 });

    const existing = await db.leads.findOne({ id, businessId: context.business.id });
    if (!existing) return NextResponse.json({ error: "Lead not found." }, { status: 404 });

    const updated = await db.leads.updateOne({ id }, updates);
    return NextResponse.json({ success: true, lead: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update lead." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) {
      return NextResponse.json({ error: context.error }, { status: context.status });
    }
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Lead ID is required." }, { status: 400 });

    await db.leads.deleteOne({ id, businessId: context.business.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete lead." }, { status: 500 });
  }
}
