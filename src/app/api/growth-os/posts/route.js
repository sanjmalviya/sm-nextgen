import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });

    const posts = await db.posts.find({ businessId: context.business.id });
    return NextResponse.json({ success: true, posts: [...posts].reverse() });
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch posts." }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    if (!context.isProfileComplete) return NextResponse.json({ error: "Onboarding incomplete.", requiresOnboarding: true }, { status: 403 });

    const { business } = context;
    const body = await req.json();
    const { title, content, platform, cta, ctaUrl, status, scheduledFor } = body;

    if (!content || content.trim().length < 5) {
      return NextResponse.json({ error: "Post content must be at least 5 characters." }, { status: 400 });
    }

    const newPost = await db.posts.insertOne({
      businessId: business.id,
      title: (title || "Campaign Post").trim(),
      content: content.trim(),
      platform: platform || "Google Business Post",
      cta: cta || "Call Now",
      ctaUrl: ctaUrl || business.website || "",
      status: status || "Scheduled",
      scheduledFor: scheduledFor || "Scheduled",
      publishedAt: status === "Published" || status === "PUBLISHED" ? new Date().toISOString() : null,
    });

    return NextResponse.json({ success: true, post: newPost }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create post." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const { business } = context;
    const body = await req.json();
    const { id, status, title, content, scheduledFor } = body;
    if (!id) return NextResponse.json({ error: "Post ID required." }, { status: 400 });

    const existing = await db.posts.findOne({ id, businessId: business.id });
    if (!existing) return NextResponse.json({ error: "Post not found." }, { status: 404 });

    const updated = await db.posts.updateOne(
      { id },
      {
        ...(status && { status }),
        ...(title && { title }),
        ...(content && { content }),
        ...(scheduledFor && { scheduledFor }),
        ...(status === "Published" || status === "PUBLISHED" ? { publishedAt: new Date().toISOString() } : {}),
      }
    );

    return NextResponse.json({ success: true, post: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Post ID required." }, { status: 400 });

    await db.posts.deleteOne({ id, businessId: context.business.id });
    return NextResponse.json({ success: true, message: "Post deleted." });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete post." }, { status: 500 });
  }
}
