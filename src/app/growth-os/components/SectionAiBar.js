"use client";

import React, { useState } from "react";
import { Bot, Play, Loader2, Sparkles, Copy, Check, ChevronDown, ChevronUp } from "lucide-react";

export default function SectionAiBar({
  agent,
  onRunAgent,
  placeholder = "Give this AI Employee a specific task for this section...",
}) {
  const [customPrompt, setCustomPrompt] = useState("");
  const [running, setRunning] = useState(false);
  const [latestOutput, setLatestOutput] = useState(agent?.lastOutput || "");
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!agent) return null;

  const handleRun = async (e) => {
    if (e) e.preventDefault();
    if (!onRunAgent || running) return;
    setRunning(true);
    try {
      const res = await onRunAgent(agent.agentKey, customPrompt.trim() || undefined);
      if (res?.output) {
        setLatestOutput(res.output);
        setExpanded(true);
        setCustomPrompt("");
      }
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="gos-card p-3.5 bg-gradient-to-r from-[#E6F6F9]/80 via-white to-white border-[#0097B2]/30 space-y-2.5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#0097B2] text-white flex items-center justify-center shrink-0 shadow-2xs">
            <Bot className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-[#0B2545]">{agent.name}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#E9F8F1] text-[#16A36A] text-[10px] font-semibold">
                {agent.status || "Active"} · {agent.tasksDone || 0} runs
              </span>
            </div>
            <p className="text-[11px] text-[#718096] truncate">{agent.role}</p>
          </div>
        </div>

        <form onSubmit={handleRun} className="flex flex-1 min-w-0 lg:max-w-xl items-center gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder={placeholder}
            className="flex-1 min-w-0 px-3 py-1.5 text-xs rounded-xl border border-[#E5EDF1] bg-white focus:outline-none focus:border-[#0097B2]"
          />
          <button
            type="submit"
            disabled={running}
            className="px-3.5 py-1.5 rounded-xl bg-[#0B2545] hover:bg-[#172B3A] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 text-[#0097B2]" />}
            <span>{running ? "Working..." : "Run AI Employee"}</span>
          </button>
          {latestOutput && (
            <button
              type="button"
              onClick={() => setExpanded((x) => !x)}
              className="p-1.5 rounded-lg border border-[#E5EDF1] text-[#718096] hover:text-[#0B2545] cursor-pointer"
              title={expanded ? "Hide AI output" : "View AI output"}
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </form>
      </div>

      {expanded && latestOutput && (
        <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0097B2]">
              <Sparkles className="w-3.5 h-3.5" /> Live AI Employee Brief ({agent.name})
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(latestOutput);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B2545] hover:text-[#0097B2] cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#16A36A]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs text-[#172B3A] leading-relaxed">{latestOutput}</pre>
        </div>
      )}
    </div>
  );
}
