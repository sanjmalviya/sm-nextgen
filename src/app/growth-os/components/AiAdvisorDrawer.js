"use client";

import React, { useState } from "react";
import { Sparkles, X, Send, ArrowUpRight, Loader2 } from "lucide-react";
import { formatINR } from "../lib/osData";

export default function AiAdvisorDrawer({
  isOpen,
  onClose,
  workspace,
  kpi,
  auditScore,
  currency = "INR",
  onNavigateTab,
}) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "ai-0",
      role: "ai",
      text: `Hi! I'm your AI Growth Advisor for ${workspace?.name || "your workspace"}. Ask what is working, where revenue is leaking, or click a quick question below.`,
    },
  ]);

  if (!isOpen) return null;

  const quickPrompts = [
    "Where are we losing leads?",
    "How do we improve Growth Score?",
    "Which ad channel has highest ROI?",
    "Create today's top 3 action items",
  ];

  const buildLocalAdvice = (q) => {
    const low = q.toLowerCase();
    if (low.includes("losing") || low.includes("lead") || low.includes("leak")) {
      return `Open CRM Pipeline or ask Kabir (Sales AI) inside Leads & CRM to inspect active deals awaiting follow-up for ${workspace?.name || "your workspace"}.`;
    }
    if (low.includes("score") || low.includes("audit") || low.includes("google")) {
      return `Your latest calculated Growth Score is ${auditScore ?? 0}/100. Open Growth Score to run a server audit across GBP categories, reviews, and website readiness.`;
    }
    return `Check the live AI Employees Hub or ask any section AI employee to analyze ${workspace?.name || "your business"} telemetry.`;
  };

  const askQuestion = async (queryText) => {
    const q = (queryText ?? input).trim();
    if (!q || isLoading) return;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: q }]);
    if (!queryText) setInput("");
    setIsLoading(true);

    let reply = null;
    try {
      const res = await fetch("/api/growth-os/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "copilot_chat",
          message: q,
          business: workspace?.name,
          category: workspace?.category || workspace?.industry,
          city: workspace?.city || workspace?.location,
          score: auditScore,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        reply = data.reply || data.result || null;
      }
    } catch (e) {}

    if (!reply) reply = buildLocalAdvice(q);

    setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: "ai", text: reply }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-[#0B2545]/35 backdrop-blur-xs" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-white border-l border-[#E5EDF1] shadow-2xl flex flex-col h-full">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E6F6F9] text-[#0097B2] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-heading font-semibold text-[#0B2545]">AI Growth Advisor</div>
              <div className="text-[11px] text-[#718096]">Plain-English Strategy Copilot</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Context Bar */}
        <div className="px-5 py-2.5 bg-[#F5F9FB] border-b border-[#E5EDF1] flex items-center justify-between text-xs">
          <span className="font-medium text-[#172B3A] truncate">{workspace?.name}</span>
          <span className="px-2 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] font-semibold">
            Score {auditScore || workspace?.score || 74}/100
          </span>
        </div>

        {/* Conversation */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 gos-scrollbar">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-[#0B2545] text-white ml-8 rounded-tr-sm"
                  : "bg-[#F5F9FB] border border-[#E5EDF1] text-[#172B3A] mr-6 rounded-tl-sm"
              }`}
            >
              {m.text}
            </div>
          ))}
          {isLoading && (
            <div className="p-3 rounded-2xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs text-[#718096] inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0097B2]" />
              <span>Analyzing workspace telemetry...</span>
            </div>
          )}
        </div>

        {/* Quick Actions & Input */}
        <div className="p-4 border-t border-[#E5EDF1] space-y-3 bg-white">
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => askQuestion(p)}
                className="px-2.5 py-1 rounded-lg bg-[#E6F6F9] text-[#0097B2] text-[11px] font-medium hover:bg-[#0097B2] hover:text-white transition cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI Advisor about leads, score, or ROI..."
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2] text-[#172B3A]"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-3.5 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigateTab("ai-advisor");
            }}
            className="w-full py-1.5 text-[11px] font-semibold text-[#0097B2] hover:underline flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Open Full-Page AI Growth Advisor</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
