import { NextResponse } from "next/server";
import db from "@/lib/growth_os/db";
import { getWorkspaceContext } from "@/lib/growth_os/auth";
import {
  getWorkspaceProviderConfig,
  getPublicProviderConfig,
  encryptCredential,
  maskApiKey,
  MODEL_CATALOG,
  routeAndExecuteAi,
} from "@/lib/growth_os/aiProviders";

export async function GET(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const [cfg, logs] = await Promise.all([
      getWorkspaceProviderConfig(context.workspace.id),
      db.aiUsageLogs.find({ workspaceId: context.workspace.id }),
    ]);

    return NextResponse.json({
      success: true,
      config: getPublicProviderConfig(cfg),
      modelCatalog: MODEL_CATALOG,
      usageLogs: [...logs].reverse().slice(0, 60),
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed loading AI provider settings." }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });

    const cfg = await getWorkspaceProviderConfig(context.workspace.id);
    const body = await req.json();

    const updates = {};
    if (body.preferredProvider) updates.preferredProvider = body.preferredProvider;
    if (body.fallbackEnabled !== undefined) updates.fallbackEnabled = Boolean(body.fallbackEnabled);
    if (body.fallbackProvider) updates.fallbackProvider = body.fallbackProvider;
    if (body.monthlyTokenBudget !== undefined) updates.monthlyTokenBudget = Number(body.monthlyTokenBudget) || 2_000_000;
    if (body.monthlyCostCapUsd !== undefined) updates.monthlyCostCapUsd = Number(body.monthlyCostCapUsd) || 25;
    if (body.maxTaskDurationMs !== undefined) updates.maxTaskDurationMs = Number(body.maxTaskDurationMs) || 25000;
    if (body.retryCount !== undefined) updates.retryCount = Number(body.retryCount) || 1;
    if (body.modelsEnabled) updates.modelsEnabled = body.modelsEnabled;
    if (body.taskRouting) updates.taskRouting = body.taskRouting;

    // AES-256-GCM Encrypt API Keys server-side; never expose plaintext back to frontend
    if (body.geminiApiKey && body.geminiApiKey.trim().length > 8) {
      const clean = body.geminiApiKey.trim();
      updates.geminiApiKeyEnc = encryptCredential(clean);
      updates.geminiKeyHint = maskApiKey(clean);
    }
    if (body.openaiApiKey && body.openaiApiKey.trim().length > 8) {
      const clean = body.openaiApiKey.trim();
      updates.openaiApiKeyEnc = encryptCredential(clean);
      updates.openaiKeyHint = maskApiKey(clean);
    }
    if (body.clearGeminiKey) {
      updates.geminiApiKeyEnc = "";
      updates.geminiKeyHint = "";
    }
    if (body.clearOpenaiKey) {
      updates.openaiApiKeyEnc = "";
      updates.openaiKeyHint = "";
    }

    const updated = await db.aiProviderConfigs.updateOne({ id: cfg.id }, updates);
    return NextResponse.json({
      success: true,
      config: getPublicProviderConfig(updated),
      message: "AI provider & routing settings saved securely.",
    });
  } catch (err) {
    return NextResponse.json({ error: "Failed saving AI provider settings." }, { status: 500 });
  }
}

// Evaluate & Benchmark Models Side-by-Side (OpenAI vs Gemini)
export async function POST(req) {
  try {
    const context = await getWorkspaceContext(req);
    if (context.error) return NextResponse.json({ error: context.error }, { status: context.status });
    const body = await req.json();
    const prompt = (body.prompt || `Suggest 2 high-impact customer acquisition ideas for ${context.business?.name || "a growing business"}.`).trim();
    const targets = Array.isArray(body.targets) ? body.targets : [
      { provider: "gemini", model: "gemini-2.5-flash" },
      { provider: "openai", model: "gpt-4o-mini" },
    ];

    const evaluations = [];
    for (const t of targets) {
      try {
        const res = await routeAndExecuteAi({
          workspaceId: context.workspace.id,
          businessId: context.business?.id,
          taskCategory: "evaluation",
          systemPrompt: "You are an AI benchmark responder. Be concise and practical.",
          userPrompt: prompt,
          forceProvider: t.provider,
          forceModel: t.model,
          disableFallback: true,
        });
        evaluations.push({
          provider: res.provider,
          model: res.model,
          status: "SUCCESS",
          latencyMs: res.latencyMs,
          totalTokens: res.totalTokens,
          estimatedCostUsd: res.estimatedCostUsd,
          output: res.text,
        });
      } catch (err) {
        evaluations.push({
          provider: t.provider,
          model: t.model,
          status: "UNAVAILABLE",
          error: err.message,
        });
      }
    }

    return NextResponse.json({ success: true, evaluations });
  } catch (err) {
    return NextResponse.json({ error: "Model evaluation failed." }, { status: 500 });
  }
}
