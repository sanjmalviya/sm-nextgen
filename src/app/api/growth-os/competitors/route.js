import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import { getAiClient } from "@/lib/growth_os/aiService";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const competitors = await db.competitors.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, competitors });
  } catch (err) {
    return NextResponse.json({ error: "Failed to load competitors." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete." }, { status: 403 });

    const { business } = context;
    const body = await req.json();
    const name = (body.name || "").trim();
    if (!name) return NextResponse.json({ error: "Competitor business name is required." }, { status: 400 });

    let notes = (body.notes || "").trim();
    if (!notes) {
      const client = getAiClient();
      if (client) {
        try {
          const r = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Give a 1-sentence local differentiation tip for "${business.name}" (${business.category} in ${business.city}) competing against "${name}" (Rating: ${body.rating || "unknown"}, Reviews: ${body.reviews || "unknown"}).`,
          });
          if (r?.text) notes = r.text.trim();
        } catch (e) {}
      }
    }

    const comp = await db.competitors.insertOne({
      businessId: business.id,
      name,
      rating: Number(body.rating) || 4.4,
      reviews: Number(body.reviews) || 0,
      postsPerMo: Number(body.postsPerMo) || 2,
      speed: body.speed || "Not scanned",
      share: body.share || "Tracked",
      notes: notes || "Tracked local competitor",
    });

    return NextResponse.json({ success: true, competitor: comp }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to add competitor." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Competitor ID required." }, { status: 400 });

    await db.competitors.deleteOne({ id, businessId: context.business.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete competitor." }, { status: 500 });
  }
}
