import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { getAiClient } from "@/lib/growth_os/aiService";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const feedbacks = await db.feedbacks.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, feedbacks: [...feedbacks].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load feedback." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { business } = context;
    const body = await req.json();
    const customerName = (body.customerName || "Customer").trim();
    const comment = (body.comment || "").trim();
    const npsScore = Math.min(10, Math.max(0, Number(body.npsScore) || 9));

    if (!comment) return NextResponse.json({ error: "Feedback comment is required." }, { status: 400 });

    let sentiment = npsScore >= 8 ? "Promoter (Positive)" : npsScore >= 6 ? "Passive (Neutral)" : "Detractor (Needs Attention)";
    let aiAction = npsScore >= 8 ? "Invite customer to post a Google Maps review." : "Schedule a direct follow-up call within 24 hours.";

    const client = getAiClient();
    if (client) {
      try {
        const res = await client.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `Analyze customer feedback for ${business.name}: NPS=${npsScore}/10, Comment="${comment}". Return 1 concise recommended action sentence.`,
        });
        if (res?.text) aiAction = res.text.trim();
      } catch (e) {}
    }

    const rec = await db.feedbacks.insertOne({
      businessId: business.id,
      customerName,
      npsScore,
      comment,
      sentiment,
      aiAction,
      channel: body.channel || "Direct Form",
    });

    return NextResponse.json({ success: true, feedback: rec }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to save feedback." }, { status: 500 });
  }
}
