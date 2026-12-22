import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { getAiClient } from "@/lib/growth_os/aiService";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const flows = await db.whatsappFlows.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, flows });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load WhatsApp flows." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { business } = context;
    const body = await req.json();
    const customerMessage = (body.customerMessage || "").trim();
    if (!customerMessage) {
      return NextResponse.json({ error: "Customer message is required." }, { status: 400 });
    }

    const client = getAiClient();
    let aiReply = `Namaste! Thank you for reaching out to ${business.name}. Could you share your phone number or requirement details so our team can assist you right away?`;

    if (client) {
      try {
        const prompt = `You are the live WhatsApp AI Receptionist for "${business.name}", a ${business.category} in ${business.city}.
Services: ${(business.services || []).join(", ") || business.category}
Opening Hours: ${business.openingHours || "Business Hours"}
Phone: ${business.phone || "Available on request"}
Goal: ${business.primaryGoal || "Qualify the lead warmly and confirm next steps"}

Customer WhatsApp message: "${customerMessage}"

Write a natural, helpful WhatsApp reply (under 55 words) that answers directly and asks 1 clear qualifying question.`;
        const res = await client.models.generateContent({ model: "gemini-2.5-flash", contents: prompt });
        if (res?.text) aiReply = res.text.trim();
      } catch (e) {}
    }

    // Increment first active flow counter
    const flows = await db.whatsappFlows.find({ businessId: business.id });
    const activeFlow = flows.find((f) => f.active);
    if (activeFlow) {
      await db.whatsappFlows.updateOne(
        { id: activeFlow.id },
        { triggerCount: (Number(activeFlow.triggerCount) || 0) + 1 }
      );
    }

    // Optionally log as a live CRM lead if requested
    let createdLead = null;
    if (body.logToCrm) {
      createdLead = await db.leads.insertOne({
        businessId: business.id,
        name: body.customerName || "WhatsApp Enquiry",
        phone: body.customerPhone || "+91 (WhatsApp)",
        email: "",
        source: "WhatsApp AI",
        stage: "New Lead",
        value: Number(body.estimatedValue) || 15000,
        note: customerMessage.slice(0, 140),
        followUp: "Immediate AI Replied",
      });
    }

    const updatedFlows = await db.whatsappFlows.find({ businessId: business.id });
    return NextResponse.json({
      success: true,
      aiReply,
      createdLead,
      flows: updatedFlows,
    });
  } catch (err) {
    return NextResponse.json({ error: "WhatsApp AI processing failed." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    const { id, active } = body;
    if (!id) return NextResponse.json({ error: "Flow ID required." }, { status: 400 });

    const existing = await db.whatsappFlows.findOne({ id, businessId: context.business.id });
    if (!existing) return NextResponse.json({ error: "Flow not found." }, { status: 404 });

    const updated = await db.whatsappFlows.updateOne(
      { id },
      { active: active !== undefined ? Boolean(active) : !existing.active }
    );
    return NextResponse.json({ success: true, flow: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to toggle WhatsApp flow." }, { status: 500 });
  }
}
