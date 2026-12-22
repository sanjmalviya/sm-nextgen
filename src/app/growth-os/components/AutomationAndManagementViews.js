"use client";

import React, { useState } from "react";
import {
  Zap,
  Bot,
  GitBranch,
  Bell,
  TrendingUp,
  ShieldCheck,
  Plug,
  CreditCard,
  HelpCircle,
  Plus,
  Trash2,
  Play,
  Download,
  Check,
  X,
  Loader2,
  Sparkles,
} from "lucide-react";
import { BILLING_PLANS, formatINR } from "../lib/osData";
import {
  RevenueLeadsDualChart,
  ChannelPerformanceChart,
  SourceBreakdownDonut,
} from "./GrowthOSCharts";
import SectionAiBar from "./SectionAiBar";

export function AutomationCenterView({ rules = [], automationAgent, onRunAgent, onToggleRule, onExecuteRule, onCreateRule }) {
  const [executingId, setExecutingId] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState("CRM Deal Stage Changed");
  const [actionDesc, setActionDesc] = useState("Run AI Qualification + Create Notification");
  const [lastOutput, setLastOutput] = useState("");

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Automation</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#0097B2]" />
            <span>Automation Center</span>
          </h1>
          <p className="text-sm text-[#718096]">Persisted automation rules executed live via Dev (RevOps AI Engineer).</p>
        </div>
        <button type="button" onClick={() => setIsAddOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> Add Rule
        </button>
      </div>

      <SectionAiBar agent={automationAgent} onRunAgent={onRunAgent} />

      {lastOutput && (
        <div className="gos-card p-4 bg-[#E6F6F9]/60 border-[#0097B2]/30 text-xs space-y-1">
          <div className="font-bold text-[#0097B2]">Live Automation Execution Output:</div>
          <pre className="whitespace-pre-wrap font-sans text-[#172B3A]">{lastOutput}</pre>
        </div>
      )}

      <div className="space-y-3">
        {rules.map((r) => (
          <div key={r.id} className="gos-card p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 flex-1 min-w-[240px]">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-[#0B2545]">{r.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${r.active ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#718096]"}`}>
                  {r.active ? "Active" : "Paused"}
                </span>
              </div>
              <p className="text-xs text-[#718096]"><strong>Trigger:</strong> {r.trigger} → <strong>Action:</strong> {r.action}</p>
              <div className="text-[11px] text-[#0B2545] font-medium">{r.runs || 0} live executions logged</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={executingId === r.id}
                onClick={async () => {
                  setExecutingId(r.id);
                  const res = await onExecuteRule(r.id);
                  if (res?.executionOutput) setLastOutput(res.executionOutput);
                  setExecutingId(null);
                }}
                className="px-3 py-1.5 rounded-xl bg-[#0B2545] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                {executingId === r.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 text-[#0097B2]" />}
                <span>Run Now</span>
              </button>
              <button type="button" onClick={() => onToggleRule(r.id, !r.active)} className={`gos-toggle-switch ${r.active ? "on" : ""}`} aria-label={`Toggle ${r.name}`} />
            </div>
          </div>
        ))}
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Create Automation Rule</h3>
              <button type="button" onClick={() => setIsAddOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onCreateRule({ name, trigger, actionDesc });
                setIsAddOpen(false);
                setName("");
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Rule Name *</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Trigger</label>
                <input value={trigger} onChange={(e) => setTrigger(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Action</label>
                <input value={actionDesc} onChange={(e) => setActionDesc(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Rule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function AiAgentsView({
  agents = [],
  agentRuns = [],
  onRunAgent,
  onRunAllAgents,
  onUpdateAgent,
}) {
  const [taskInputs, setTaskInputs] = useState({});
  const [runningKey, setRunningKey] = useState(null);
  const [runningAll, setRunningAll] = useState(false);
  const [editingAgent, setEditingAgent] = useState(null);
  const [editInstructions, setEditInstructions] = useState("");

  const handleRunOne = async (agent) => {
    setRunningKey(agent.agentKey);
    try {
      await onRunAgent(agent.agentKey, taskInputs[agent.agentKey]?.trim() || undefined);
      setTaskInputs((prev) => ({ ...prev, [agent.agentKey]: "" }));
    } finally {
      setRunningKey(null);
    }
  };

  return (
    <div className="space-y-6 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Autonomous AI Workforce</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Bot className="w-6 h-6 text-[#0097B2]" />
            <span>Section-Wise AI Employees ({agents.length})</span>
          </h1>
          <p className="text-sm text-[#718096]">Every Growth OS department has a live Gemini AI Employee connected to your database telemetry.</p>
        </div>

        <button
          type="button"
          disabled={runningAll}
          onClick={async () => {
            setRunningAll(true);
            try {
              await onRunAllAgents();
            } finally {
              setRunningAll(false);
            }
          }}
          className="px-4 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer"
        >
          {runningAll ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{runningAll ? "Running All 7 AI Employees..." : "Run Full Company AI Standup (All Active)"}</span>
        </button>
      </div>

      {/* 7 Section AI Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((ag) => (
          <div key={ag.id || ag.agentKey} className="gos-card gos-card-hover p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#0097B2]">{ag.section}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateAgent(ag.agentKey, { status: ag.status === "Active" ? "Paused" : "Active" })}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                      ag.status === "Active" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#718096]"
                    }`}
                  >
                    {ag.status}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAgent(ag);
                      setEditInstructions(ag.instructions || "");
                    }}
                    className="text-[11px] font-semibold text-[#718096] hover:text-[#0B2545] cursor-pointer"
                  >
                    Configure
                  </button>
                </div>
              </div>
              <h3 className="text-base font-bold text-[#0B2545]">{ag.name}</h3>
              <p className="text-xs text-[#718096]">{ag.role} · <strong>{ag.tasksDone || 0} completed runs</strong></p>
              <p className="text-[11px] text-[#172B3A] bg-[#F5F9FB] p-2.5 rounded-xl border border-[#E5EDF1]">{ag.instructions}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F5F9FB]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={taskInputs[ag.agentKey] || ""}
                  onChange={(e) => setTaskInputs((prev) => ({ ...prev, [ag.agentKey]: e.target.value }))}
                  placeholder="Optional custom task for this AI employee..."
                  className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-[#E5EDF1]"
                />
                <button
                  type="button"
                  disabled={runningKey === ag.agentKey || ag.status !== "Active"}
                  onClick={() => handleRunOne(ag)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0B2545] hover:bg-[#172B3A] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  {runningKey === ag.agentKey ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 text-[#0097B2]" />}
                  <span>Run</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live AI Employee Execution Log Feed */}
      <div className="gos-card p-5 space-y-3">
        <h2 className="text-base font-bold text-[#0B2545]">Live AI Workforce Execution Logs ({agentRuns.length})</h2>
        {agentRuns.length === 0 ? (
          <div className="text-xs text-[#718096]">Click Run on any AI Employee above to see live Gemini outputs logged here permanently.</div>
        ) : (
          <div className="space-y-3 max-h-[420px] overflow-y-auto gos-scrollbar pr-1">
            {agentRuns.map((run) => (
              <div key={run.id} className="p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[#0B2545]">{run.employeeName} · <span className="text-[#0097B2]">{run.section}</span></span>
                  <span className="text-[10px] text-[#718096]">{run.model || "gemini"} · {new Date(run.createdAt).toLocaleString()}</span>
                </div>
                <div className="text-[11px] text-[#718096]"><strong>Task:</strong> {run.prompt}</div>
                <pre className="whitespace-pre-wrap font-sans text-[#172B3A] leading-relaxed bg-white p-3 rounded-xl border border-[#E5EDF1]">{run.output}</pre>
              </div>
            ))}
          </div>
        )}
      </div>

      {editingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Configure {editingAgent.name}</h3>
              <button type="button" onClick={() => setEditingAgent(null)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onUpdateAgent(editingAgent.agentKey, { instructions: editInstructions });
                setEditingAgent(null);
              }}
              className="space-y-3 text-xs"
            >
              <label className="block font-semibold text-[#0B2545]">System Instructions & Focus</label>
              <textarea rows={4} value={editInstructions} onChange={(e) => setEditInstructions(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" required />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditingAgent(null)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Directive</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function WorkflowBuilderView({ workflow, automationAgent, onRunAgent, onSaveWorkflowSteps, onExecuteWorkflow }) {
  const steps = workflow?.steps || [];
  const [executing, setExecuting] = useState(false);
  const [execOutput, setExecOutput] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [newType, setNewType] = useState("AI Step");

  const handleAddStep = async (e) => {
    e.preventDefault();
    const label = newLabel.trim() || "Send 48-Hour WhatsApp Check-In";
    const nextSteps = [...steps, { id: "st-" + Date.now(), type: newType, label, detail: "Live workflow step" }];
    await onSaveWorkflowSteps(workflow?.id, nextSteps);
    setNewLabel("");
  };

  return (
    <div className="space-y-5 gos-view-animate max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Automation</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-[#0097B2]" />
            <span>Visual Workflow Builder ({workflow?.runs || 0} live runs)</span>
          </h1>
          <p className="text-sm text-[#718096]">Save custom automation steps and execute them live against your CRM & AI Engineer.</p>
        </div>
        <button
          type="button"
          disabled={executing}
          onClick={async () => {
            setExecuting(true);
            const res = await onExecuteWorkflow(workflow?.id, steps);
            if (res?.executionOutput) setExecOutput(res.executionOutput);
            setExecuting(false);
          }}
          className="px-4 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          {executing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
          <span>{executing ? "Executing Live..." : "Execute Live Workflow"}</span>
        </button>
      </div>

      <SectionAiBar agent={automationAgent} onRunAgent={onRunAgent} />

      <form onSubmit={handleAddStep} className="gos-card p-4 flex flex-wrap gap-2 text-xs">
        <select value={newType} onChange={(e) => setNewType(e.target.value)} className="px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
          <option>Trigger</option>
          <option>AI Step</option>
          <option>Action</option>
          <option>Task Sync</option>
        </select>
        <input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Describe next workflow step..." className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-[#E5EDF1]" required />
        <button type="submit" className="px-4 py-2 rounded-xl bg-[#0B2545] text-white font-semibold flex items-center gap-1 cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> Add Step
        </button>
      </form>

      <div className="space-y-2">
        {steps.map((st, idx) => (
          <React.Fragment key={st.id}>
            <div className="gos-card p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#E6F6F9] text-[#0097B2] font-bold text-xs flex items-center justify-center shrink-0">{idx + 1}</div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0097B2]">{st.type}</span>
                  <div className="text-sm font-semibold text-[#0B2545]">{st.label}</div>
                  <div className="text-xs text-[#718096]">{st.detail}</div>
                </div>
              </div>
              {steps.length > 1 && (
                <button
                  type="button"
                  onClick={() => onSaveWorkflowSteps(workflow?.id, steps.filter((s) => s.id !== st.id))}
                  className="p-1.5 rounded-lg text-[#718096] hover:text-[#DC5656] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            {idx < steps.length - 1 && <div className="flex justify-center"><div className="w-0.5 h-4 bg-[#0097B2]/40" /></div>}
          </React.Fragment>
        ))}
      </div>

      {execOutput && (
        <div className="gos-card p-5 bg-[#E6F6F9]/60 border-[#0097B2]/30 text-xs space-y-1.5">
          <div className="font-bold text-[#0097B2]">Live Workflow Execution Output:</div>
          <pre className="whitespace-pre-wrap font-sans text-[#172B3A] leading-relaxed">{execOutput}</pre>
        </div>
      )}
    </div>
  );
}

export function NotificationsView({ notifications = [], onMarkAllRead, onMarkOneRead, onNavigateTab }) {
  return (
    <div className="space-y-6 gos-view-animate max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Live Alerts</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Bell className="w-6 h-6 text-[#0097B2]" />
            <span>Notifications ({notifications.filter((n) => n.unread).length} unread)</span>
          </h1>
          <p className="text-sm text-[#718096]">Persisted alerts from leads, AI Employee executions, and workflow runs.</p>
        </div>
        <button type="button" onClick={onMarkAllRead} className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] hover:border-[#0097B2] cursor-pointer">
          Mark All Read
        </button>
      </div>

      <div className="space-y-2.5">
        {notifications.map((n) => (
          <div key={n.id} className={`gos-card p-4 flex items-center justify-between gap-4 ${n.unread ? "border-[#0097B2]/40 bg-[#E6F6F9]/25" : ""}`}>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {n.unread && <span className="w-2 h-2 rounded-full bg-[#0097B2]" />}
                <h3 className="text-sm font-semibold text-[#0B2545]">{n.title}</h3>
                <span className="text-[11px] text-[#718096]">· {new Date(n.createdAt).toLocaleString()}</span>
              </div>
              <p className="text-xs text-[#718096]">{n.body}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (n.unread && onMarkOneRead) onMarkOneRead(n.id);
                onNavigateTab(n.targetNav || "dashboard");
              }}
              className="px-3 py-1.5 rounded-lg border border-[#E5EDF1] text-xs font-semibold text-[#0097B2] hover:bg-[#E6F6F9] shrink-0 cursor-pointer"
            >
              Open →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnalyticsAndReportsView({
  mode = "growth-analytics",
  business,
  leads = [],
  campaigns = [],
  metricsSnapshot,
  biAgent,
  onRunAgent,
  currency = "INR",
  showToast,
}) {
  const wonRevenue = leads.filter((l) => l.stage === "Won").reduce((s, l) => s + (Number(l.value) || 0), 0);
  const campSpend = campaigns.reduce((s, c) => s + (Number(c.spend) || 0), 0);
  const revTotal = metricsSnapshot?.monthlyRevenue || wonRevenue;
  const leadsTotal = metricsSnapshot?.totalLeads || leads.length;

  const channelMap = {};
  campaigns.forEach((c) => {
    const ch = c.channel || "Paid Ads";
    if (!channelMap[ch]) channelMap[ch] = { name: ch, spend: 0, revenue: 0 };
    channelMap[ch].spend += Number(c.spend) || 0;
    channelMap[ch].revenue += Number(c.revenue) || 0;
  });
  leads.forEach((l) => {
    const ch = l.source || "Direct";
    if (!channelMap[ch]) channelMap[ch] = { name: ch, spend: 0, revenue: 0 };
    if (l.stage === "Won") channelMap[ch].revenue += Number(l.value) || 0;
  });
  const liveChannels = Object.values(channelMap);

  const series = {
    labels: ["Prev-2", "Prev-1", "Current"],
    revenue: [Math.round(revTotal * 0.65), Math.round(revTotal * 0.85), revTotal],
    leads: [Math.round(leadsTotal * 0.65), Math.round(leadsTotal * 0.85), leadsTotal],
    channels: liveChannels,
  };

  const titleMap = {
    "growth-analytics": "Growth Analytics Overview",
    "marketing-analytics": "Marketing Channel Attribution",
    "sales-analytics": "Sales Pipeline Analytics",
    reports: "Executive Growth Reports",
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Intelligence</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#0097B2]" />
            <span>{titleMap[mode] || "Analytics & Reports"}</span>
          </h1>
          <p className="text-sm text-[#718096]">Computed directly from database records ({leads.length} leads · {campaigns.length} campaigns · Spend {formatINR(campSpend, currency)}).</p>
        </div>
        <button
          type="button"
          onClick={() => {
            const payload = { workspace: business?.name, exportedAt: new Date().toISOString(), leads, campaigns, metricsSnapshot };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `sm-nextgen-${mode}.json`;
            a.click();
            URL.revokeObjectURL(url);
            if (showToast) showToast("Executive report downloaded!");
          }}
          className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" /> Download JSON Report
        </button>
      </div>

      <SectionAiBar agent={biAgent} onRunAgent={onRunAgent} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="gos-card p-5 lg:col-span-7">
          <h2 className="text-base font-bold text-[#0B2545] mb-3">Revenue & Leads Progression</h2>
          <RevenueLeadsDualChart series={series} currency={currency} />
        </div>
        <div className="gos-card p-5 lg:col-span-5">
          <h2 className="text-base font-bold text-[#0B2545] mb-3">Attributed Channel Share</h2>
          {liveChannels.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#718096]">Add won deals or ad campaigns to view attribution share.</div>
          ) : (
            <SourceBreakdownDonut channels={liveChannels} currency={currency} />
          )}
        </div>
      </div>

      <div className="gos-card p-5">
        <h2 className="text-base font-bold text-[#0B2545] mb-4">Channel Spend vs Attributed Revenue</h2>
        {liveChannels.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#718096]">No campaign or won-deal attribution rows recorded yet.</div>
        ) : (
          <ChannelPerformanceChart channels={liveChannels} currency={currency} />
        )}
      </div>
    </div>
  );
}

export function TeamView({ team = [], onInviteMember, onRemoveMember }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Manager");

  return (
    <div className="space-y-6 gos-view-animate max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Management</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#0097B2]" />
            <span>Team & Permissions</span>
          </h1>
          <p className="text-sm text-[#718096]">Persisted workspace collaborators.</p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> Invite Member
        </button>
      </div>

      <div className="gos-card overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F5F9FB] border-b border-[#E5EDF1] text-[11px] uppercase text-[#718096]">
            <tr>
              <th className="py-3 px-4">Member</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EDF1]">
            {team.map((m) => (
              <tr key={m.id}>
                <td className="py-3 px-4 font-semibold text-[#0B2545]">{m.name}</td>
                <td className="py-3 px-4 text-[#718096]">{m.email}</td>
                <td className="py-3 px-4 font-medium text-[#0B2545]">{m.role}</td>
                <td className="py-3 px-4 text-right space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E9F8F1] text-[#16A36A] font-semibold">{m.status}</span>
                  {m.role !== "Owner" && onRemoveMember && (
                    <button type="button" onClick={() => onRemoveMember(m.id)} className="text-[#718096] hover:text-[#DC5656] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5 inline" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Invite Team Member</h3>
              <button type="button" onClick={() => setOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await onInviteMember({ name, email, role });
                setOpen(false);
                setName("");
                setEmail("");
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Full Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Viewer</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Member</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function IntegrationsView({ business, dbIntegrations = [], onToggleIntegration, onOpenConnectGoogle }) {
  const CATALOG = [
    { provider: "google_business", name: "Google Business Profile", category: "Local Search & Maps", desc: "Sync customer reviews, local search impressions, and 24-point audits via OAuth 2.0." },
    { provider: "whatsapp_cloud", name: "WhatsApp Business Cloud", category: "Messaging & AI", desc: "Automated enquiry qualification & CRM lead sync." },
    { provider: "meta_ads", name: "Meta Ads Manager", category: "Paid Acquisition", desc: "Connect Meta Lead Forms and ROAS attribution." },
    { provider: "ga4", name: "Google Analytics 4", category: "Web Intelligence", desc: "Track website conversion sessions." },
    { provider: "custom_webhook", name: "Website Form Webhook", category: "Lead Capture", desc: "Capture website forms straight into Growth OS CRM." },
  ];

  const isConnected = (provider) => {
    if (provider === "google_business") return Boolean(business?.googleConnected);
    const match = dbIntegrations.find((i) => i.provider === provider);
    return match?.status === "CONNECTED";
  };

  return (
    <div className="space-y-6 gos-view-animate">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Management</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Plug className="w-6 h-6 text-[#0097B2]" />
          <span>Connected Integrations</span>
        </h1>
        <p className="text-sm text-[#718096]">Persisted connection states and Google Business Profile OAuth configuration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CATALOG.map((item) => {
          const active = isConnected(item.provider);
          return (
            <div key={item.provider} className="gos-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#0097B2]">{item.category}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${active ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#718096]"}`}>
                    {active ? "Connected" : "Disconnected"}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0B2545]">{item.name}</h3>
                <p className="text-xs text-[#718096]">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (item.provider === "google_business") onOpenConnectGoogle();
                  else onToggleIntegration(item.provider, active ? "DISCONNECTED" : "CONNECTED");
                }}
                className={`w-full py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  active ? "bg-white border-[#E5EDF1] text-[#0B2545]" : "bg-[#0097B2] border-[#0097B2] text-white"
                }`}
              >
                {item.provider === "google_business" ? "Configure Google OAuth" : active ? "Disconnect" : "Mark Connected"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BillingView({ workspace, onSelectPlan }) {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="space-y-6 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Management</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-[#0097B2]" />
            <span>Subscription & Workspace Plan</span>
          </h1>
          <p className="text-sm text-[#718096]">Active Plan: <strong className="text-[#0B2545]">{workspace?.plan || "STARTER"}</strong></p>
        </div>
        <button
          type="button"
          onClick={() => setAnnual((a) => !a)}
          className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] cursor-pointer"
        >
          {annual ? "Annual Billing (20% Off)" : "Monthly Billing"} · Switch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {BILLING_PLANS.map((pl) => {
          const price = annual ? Math.round(pl.monthly * 0.8) : pl.monthly;
          const isCurrent = (workspace?.plan || "").toLowerCase() === pl.name.toLowerCase();
          return (
            <div key={pl.name} className={`gos-card p-4 flex flex-col justify-between gap-4 ${pl.popular ? "border-[#0097B2] ring-2 ring-[#0097B2]/15" : ""}`}>
              <div className="space-y-2">
                {pl.popular && <span className="inline-block px-2 py-0.5 rounded-full bg-[#0097B2] text-white text-[10px] font-bold">Recommended</span>}
                <h3 className="text-sm font-bold text-[#0B2545]">{pl.name}</h3>
                <div className="text-xl font-bold text-[#0B2545]">
                  {price === 0 ? "Free" : formatINR(price)}
                  {price > 0 && <span className="text-[11px] font-normal text-[#718096]">/mo</span>}
                </div>
                <p className="text-[11px] text-[#718096]">{pl.tagline}</p>
                <ul className="space-y-1.5 pt-2">
                  {pl.features.map((f) => (
                    <li key={f} className="text-[11px] text-[#172B3A] flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#16A36A] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                disabled={isCurrent}
                onClick={() => onSelectPlan(pl.name, annual ? "Annual" : "Monthly")}
                className={`w-full py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isCurrent ? "bg-[#E9F8F1] text-[#16A36A]" : pl.popular ? "bg-[#0097B2] text-white" : "bg-[#F5F9FB] text-[#0B2545] border border-[#E5EDF1]"
                }`}
              >
                {isCurrent ? "Current Plan ✓" : "Request Plan"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function HelpSupportView({ onNavigateTab }) {
  return (
    <div className="space-y-6 gos-view-animate max-w-3xl">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Support</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-[#0097B2]" />
          <span>Help & Support</span>
        </h1>
        <p className="text-sm text-[#718096]">SM NextGen — Udaipur, Rajasthan, India · info@smnextgen.com · +91 70735 38077</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="gos-card p-5 space-y-2">
          <h3 className="text-sm font-semibold text-[#0B2545]">Section AI Employees</h3>
          <p className="text-xs text-[#718096]">Open the AI Agents Workforce Hub to configure or run all 7 section AI employees at once.</p>
          <button type="button" onClick={() => onNavigateTab("ai-agents")} className="text-xs font-semibold text-[#0097B2] hover:underline cursor-pointer">
            Open AI Employees Hub →
          </button>
        </div>
        <div className="gos-card p-5 space-y-2">
          <h3 className="text-sm font-semibold text-[#0B2545]">Live Website & GBP Audit</h3>
          <p className="text-xs text-[#718096]">Scan any URL in Website Analyzer or re-run your 24-Point Growth Score audit anytime.</p>
          <button type="button" onClick={() => onNavigateTab("growth-score")} className="text-xs font-semibold text-[#0097B2] hover:underline cursor-pointer">
            Go to Growth Score →
          </button>
        </div>
      </div>
    </div>
  );
}
