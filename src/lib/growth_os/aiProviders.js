// Modular Provider-Independent AI Orchestration Layer (Gemini + OpenAI + Extensible Adapters)
// Includes AES-256-GCM Credential Encryption, Cost Tracking, Task Routing, Retries & Budget Caps
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import db from "./db";

function getEncryptionKey() {
  const secret = process.env.AI_CREDENTIAL_KEY || process.env.JWT_SECRET || "sm-nextgen-growth-os-fallback-key";
  return crypto.createHash("sha256").update(secret).digest();
}

export function encryptCredential(plaintext) {
  if (!plaintext) return "";
  const iv = crypto.randomBytes(12);
  const key = getEncryptionKey();
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  let enc = cipher.update(plaintext, "utf8", "hex");
  enc += cipher.final("hex");
  const tag = cipher.getAuthTag().toString("hex");
  return `${iv.toString("hex")}:${tag}:${enc}`;
}

export function decryptCredential(payload) {
  if (!payload || !payload.includes(":")) return "";
  try {
    const [ivHex, tagHex, dataHex] = payload.split(":");
    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    let dec = decipher.update(dataHex, "hex", "utf8");
    dec += decipher.final("utf8");
    return dec;
  } catch (e) {
    return "";
  }
}

export function maskApiKey(rawKey) {
  if (!rawKey || rawKey.length < 8) return "";
  return `${rawKey.slice(0, 4)}••••••${rawKey.slice(-4)}`;
}

// Per-1M token pricing estimates in USD for cost monitoring
export const MODEL_CATALOG = {
  gemini: [
    { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash (Balanced Speed & Quality)", inputPer1M: 0.15, outputPer1M: 0.60, speed: "Fast", tier: "balanced" },
    { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro (Deep Reasoning & Strategy)", inputPer1M: 1.25, outputPer1M: 5.00, speed: "Medium", tier: "quality" },
    { id: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash-Lite (Ultra-Low Cost)", inputPer1M: 0.075, outputPer1M: 0.30, speed: "Fastest", tier: "economy" },
  ],
  openai: [
    { id: "gpt-4o-mini", label: "GPT-4o mini (Fast & Cost-Efficient)", inputPer1M: 0.15, outputPer1M: 0.60, speed: "Fast", tier: "balanced" },
    { id: "gpt-4o", label: "GPT-4o (High-Quality Multimodal)", inputPer1M: 2.50, outputPer1M: 10.00, speed: "Medium", tier: "quality" },
    { id: "o3-mini", label: "o3-mini (Analytical Reasoning)", inputPer1M: 1.10, outputPer1M: 4.40, speed: "Medium", tier: "reasoning" },
  ],
};

export const DEFAULT_PROVIDER_CONFIG = {
  preferredProvider: "gemini",
  fallbackEnabled: true,
  fallbackProvider: "openai",
  monthlyTokenBudget: 2_000_000,
  monthlyCostCapUsd: 25,
  maxTaskDurationMs: 25000,
  retryCount: 1,
  modelsEnabled: {
    "gemini-2.5-flash": true,
    "gemini-2.5-pro": true,
    "gemini-2.5-flash-lite": true,
    "gpt-4o-mini": true,
    "gpt-4o": true,
    "o3-mini": true,
  },
  taskRouting: {
    strategy: { provider: "gemini", model: "gemini-2.5-flash" },
    marketing: { provider: "gemini", model: "gemini-2.5-flash" },
    sales: { provider: "gemini", model: "gemini-2.5-flash" },
    research: { provider: "gemini", model: "gemini-2.5-flash" },
    operations: { provider: "gemini", model: "gemini-2.5-flash-lite" },
  },
};

export async function getWorkspaceProviderConfig(workspaceId) {
  let cfg = await db.aiProviderConfigs.findOne({ workspaceId });
  if (!cfg) {
    cfg = await db.aiProviderConfigs.insertOne({
      workspaceId,
      ...DEFAULT_PROVIDER_CONFIG,
      geminiApiKeyEnc: "",
      openaiApiKeyEnc: "",
      geminiKeyHint: "",
      openaiKeyHint: "",
    });
  }
  return cfg;
}

export function getPublicProviderConfig(cfg) {
  const envGemini = Boolean(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
  const envOpenAi = Boolean(process.env.OPENAI_API_KEY);
  return {
    id: cfg.id,
    workspaceId: cfg.workspaceId,
    preferredProvider: cfg.preferredProvider || "gemini",
    fallbackEnabled: cfg.fallbackEnabled !== false,
    fallbackProvider: cfg.fallbackProvider || "openai",
    monthlyTokenBudget: Number(cfg.monthlyTokenBudget) || 2_000_000,
    monthlyCostCapUsd: Number(cfg.monthlyCostCapUsd) || 25,
    maxTaskDurationMs: Number(cfg.maxTaskDurationMs) || 25000,
    retryCount: Number(cfg.retryCount ?? 1),
    modelsEnabled: cfg.modelsEnabled || DEFAULT_PROVIDER_CONFIG.modelsEnabled,
    taskRouting: cfg.taskRouting || DEFAULT_PROVIDER_CONFIG.taskRouting,
    credentials: {
      gemini: {
        hasWorkspaceKey: Boolean(cfg.geminiApiKeyEnc),
        hasEnvKey: envGemini,
        keyHint: cfg.geminiKeyHint || (envGemini ? "Env Active" : ""),
        configured: Boolean(cfg.geminiApiKeyEnc || envGemini),
      },
      openai: {
        hasWorkspaceKey: Boolean(cfg.openaiApiKeyEnc),
        hasEnvKey: envOpenAi,
        keyHint: cfg.openaiKeyHint || (envOpenAi ? "Env Active" : ""),
        configured: Boolean(cfg.openaiApiKeyEnc || envOpenAi),
      },
    },
  };
}

function estimateTokens(str) {
  return Math.max(1, Math.ceil(String(str || "").length / 4));
}

function computeCostUsd(provider, modelId, promptTokens, completionTokens) {
  const list = MODEL_CATALOG[provider] || [];
  const meta = list.find((m) => m.id === modelId) || { inputPer1M: 0.15, outputPer1M: 0.60 };
  return (promptTokens / 1_000_000) * meta.inputPer1M + (completionTokens / 1_000_000) * meta.outputPer1M;
}

function resolveApiKey(provider, cfg) {
  if (provider === "gemini") {
    const dec = decryptCredential(cfg?.geminiApiKeyEnc);
    return dec || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
  }
  if (provider === "openai") {
    const dec = decryptCredential(cfg?.openaiApiKeyEnc);
    return dec || process.env.OPENAI_API_KEY || "";
  }
  return "";
}

async function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

// Adapter 1: Google Gemini
async function callGeminiAdapter({ apiKey, model, systemPrompt, userPrompt, timeoutMs = 20000 }) {
  const client = new GoogleGenAI({ apiKey });
  const contents = systemPrompt ? `${systemPrompt}\n\n---\n${userPrompt}` : userPrompt;
  const res = await withTimeout(
    client.models.generateContent({ model: model || "gemini-2.5-flash", contents }),
    timeoutMs,
    `Gemini:${model}`
  );
  const text = res?.text?.trim();
  if (!text) throw new Error("Empty response from Gemini API");
  const usage = res?.usageMetadata || {};
  const promptTokens = usage.promptTokenCount || estimateTokens(contents);
  const completionTokens = usage.candidatesTokenCount || estimateTokens(text);
  return { text, promptTokens, completionTokens, provider: "gemini", model: model || "gemini-2.5-flash" };
}

// Adapter 2: OpenAI Chat Completions API
async function callOpenAiAdapter({ apiKey, model, systemPrompt, userPrompt, timeoutMs = 20000 }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const messages = [];
    if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
    messages.push({ role: "user", content: userPrompt });

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || "gpt-4o-mini",
        messages,
        temperature: 0.4,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error?.message || `OpenAI API error ${res.status}`);
    }
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("Empty response from OpenAI API");
    const promptTokens = data?.usage?.prompt_tokens || estimateTokens((systemPrompt || "") + userPrompt);
    const completionTokens = data?.usage?.completion_tokens || estimateTokens(text);
    return { text, promptTokens, completionTokens, provider: "openai", model: model || "gpt-4o-mini" };
  } finally {
    clearTimeout(timer);
  }
}

export const PROVIDER_ADAPTERS = {
  gemini: callGeminiAdapter,
  openai: callOpenAiAdapter,
};

// Choose provider/model according to routing policy, employee preference, and credential availability
export function selectModelRoute({ cfg, taskCategory = "strategy", employee = null, forceProvider = null, forceModel = null, disableFallback = false }) {
  const routing = cfg?.taskRouting?.[taskCategory] || null;
  let primaryProvider =
    forceProvider ||
    (employee?.modelProvider && employee.modelProvider !== "auto" ? employee.modelProvider : null) ||
    routing?.provider ||
    cfg?.preferredProvider ||
    "gemini";

  let primaryModel =
    forceModel ||
    (employee?.modelName && employee.modelName !== "auto" ? employee.modelName : null) ||
    routing?.model ||
    (primaryProvider === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash");

  // Validate availability; fallback cleanly if primary key missing and fallback enabled
  if (!disableFallback && !resolveApiKey(primaryProvider, cfg) && cfg?.fallbackEnabled !== false) {
    const alt = primaryProvider === "gemini" ? "openai" : "gemini";
    if (resolveApiKey(alt, cfg)) {
      primaryProvider = alt;
      primaryModel = alt === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash";
    }
  }

  return { provider: primaryProvider, model: primaryModel };
}

// Central Route + Execute + Retry + Fallback + Budget & Usage Logging
export async function routeAndExecuteAi({
  workspaceId,
  businessId,
  employee = null,
  taskCategory = "strategy",
  systemPrompt = "",
  userPrompt = "",
  forceProvider = null,
  forceModel = null,
  disableFallback = false,
}) {
  const cfg = await getWorkspaceProviderConfig(workspaceId);

  // Enforce monthly budget / token guard
  const logs = await db.aiUsageLogs.find({ workspaceId });
  const nowMonth = new Date().toISOString().slice(0, 7);
  const monthLogs = logs.filter((l) => String(l.createdAt || "").startsWith(nowMonth));
  const usedTokens = monthLogs.reduce((s, l) => s + (Number(l.totalTokens) || 0), 0);
  const usedCost = monthLogs.reduce((s, l) => s + (Number(l.estimatedCostUsd) || 0), 0);

  if (usedTokens >= (Number(cfg.monthlyTokenBudget) || 2_000_000)) {
    throw new Error(`Monthly AI token budget exceeded (${usedTokens.toLocaleString()} tokens). Raise budget in AI Providers settings.`);
  }
  if (usedCost >= (Number(cfg.monthlyCostCapUsd) || 25)) {
    throw new Error(`Monthly AI spend cap exceeded ($${usedCost.toFixed(4)} USD). Raise cap in AI Providers settings.`);
  }

  const route = selectModelRoute({ cfg, taskCategory, employee, forceProvider, forceModel, disableFallback });
  const timeoutMs = Number(cfg.maxTaskDurationMs) || 22000;
  const maxRetries = Math.min(2, Number(cfg.retryCount ?? 1));

  if (disableFallback && !resolveApiKey(route.provider, cfg)) {
    throw new Error(`${route.provider.toUpperCase()} API key is not configured for model ${route.model}. Add a key above to test.`);
  }

  const candidates = [{ provider: route.provider, model: route.model }];
  if (!disableFallback && cfg.fallbackEnabled !== false) {
    const fbProv = route.provider === "gemini" ? "openai" : "gemini";
    candidates.push({ provider: fbProv, model: fbProv === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash" });
    if (route.provider === "gemini" && route.model !== "gemini-2.5-flash-lite") {
      candidates.push({ provider: "gemini", model: "gemini-2.5-flash-lite" });
    }
  }

  const startedAt = Date.now();
  let lastError = null;

  for (const cand of candidates) {
    const apiKey = resolveApiKey(cand.provider, cfg);
    if (!apiKey) continue;
    if (cfg.modelsEnabled && cfg.modelsEnabled[cand.model] === false) continue;

    const adapter = PROVIDER_ADAPTERS[cand.provider];
    if (!adapter) continue;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const res = await adapter({
          apiKey,
          model: cand.model,
          systemPrompt,
          userPrompt,
          timeoutMs,
        });
        const latencyMs = Date.now() - startedAt;
        const totalTokens = res.promptTokens + res.completionTokens;
        const estimatedCostUsd = computeCostUsd(res.provider, res.model, res.promptTokens, res.completionTokens);

        await db.aiUsageLogs.insertOne({
          workspaceId,
          businessId,
          employeeId: employee?.id || null,
          employeeKey: employee?.employeeKey || employee?.agentKey || "system",
          employeeName: employee?.name || "AI Router",
          provider: res.provider,
          model: res.model,
          taskCategory,
          promptTokens: res.promptTokens,
          completionTokens: res.completionTokens,
          totalTokens,
          estimatedCostUsd,
          latencyMs,
          status: "SUCCESS",
        });

        return {
          ...res,
          totalTokens,
          estimatedCostUsd,
          latencyMs,
          fallbackUsed: cand.provider !== route.provider || cand.model !== route.model,
        };
      } catch (err) {
        lastError = err;
      }
    }
  }

  throw new Error(
    lastError?.message || "No configured AI provider succeeded. Configure Gemini or OpenAI API credentials in AI Providers."
  );
}
