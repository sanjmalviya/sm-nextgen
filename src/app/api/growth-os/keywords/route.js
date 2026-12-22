import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { getAiClient } from "@/lib/growth_os/aiService";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const keywords = await db.keywords.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, keywords: [...keywords].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch keywords." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { business } = context;
    const body = await req.json();
    const term = (body.term || "").trim();
    if (!term) return NextResponse.json({ error: "Keyword term is required." }, { status: 400 });

    let rank = body.rank ? Number(body.rank) : 0;
    let difficulty = body.difficulty || "Medium";
    let aiAdvice = `Target "${term}" across your Google Business Profile description, H1/title tag, and weekly GBP posts.`;

    const client = getAiClient();
    if (client) {
      try {
        const res = await client.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `For business "${business.name}" (${business.category} in ${business.city}), give a 1-sentence local SEO optimization tip and difficulty ("Low"|"Medium"|"High") for keyword "${term}". Output ONLY valid JSON: {"difficulty":"Medium","advice":"..."}`,
        });
        if (res?.text) {
          const cleaned = res.text.replace(/```json|```/g, "").trim();
          const parsed = JSON.parse(cleaned);
          if (parsed.difficulty) difficulty = parsed.difficulty;
          if (parsed.advice) aiAdvice = parsed.advice;
        }
      } catch (e) {}
    }

    const kw = await db.keywords.insertOne({
      businessId: business.id,
      term,
      rank: rank || null,
      change: 0,
      volume: Number(body.volume) || 0,
      difficulty,
      aiAdvice,
    });

    return NextResponse.json({ success: true, keyword: kw }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to track keyword." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Keyword ID required." }, { status: 400 });

    await db.keywords.deleteOne({ id, businessId: context.business.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete keyword." }, { status: 500 });
  }
}
