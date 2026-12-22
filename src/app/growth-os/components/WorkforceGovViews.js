"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  ShieldAlert,
  Database,
  SlidersHorizontal,
  CheckCircle2,
  XCircle,
  Lock,
  Plus,
  Trash2,
  Pencil,
  Search,
  Sparkles,
  Loader2,
  KeyRound,
  ShieldCheck,
  Activity,
  X,
} from "lucide-react";

const APPROVAL_POLICY_LABELS = [
  {
    key: "publish_social_post",
    label: "Publishing Social Media & GBP Posts",
    desc: "Require approval before publishing external posts to brand profiles.",
    risk: "External",
  },
  {
    key: "send_bulk_whatsapp",
    label: "Sending Bulk Marketing Messages",
    desc: "Require approval before dispatching WhatsApp or SMS broadcasts.",
    risk: "External",
  },
  {
    key: "launch_ad_campaign",
    label: "Launching Advertising Campaigns",
    desc: "Require approval before activating new live paid ad campaigns.",
    risk: "Financial",
  },
  {
    key: "update_ad_budget",
    label: "Changing Advertising Budgets",
    desc: "Require approval before modifying campaign spend limits.",
    risk: "Financial",
  },
  {
    key: "send_external_email",
    label: "Sending External Business Emails",
    desc: "Require approval before emailing external prospects or clients.",
    risk: "External",
  },
  {
    key: "bulk_modify_leads",
    label: "Modifying Customer Records in Bulk",
    desc: "Require approval before mass-updating CRM stages or contacts.",
    risk: "Destructive",
  },
  {
    key: "financial_commitment",
    label: "Making Financial Commitments",
    desc: "Require approval for commercial offers, discounts, or billing updates.",
    risk: "Financial",
  },
  {
    key: "delete_important_record",
    label: "Deleting Important Records",
    desc: "Require approval before removing leads, campaigns, or knowledge items.",
    risk: "Destructive",
  },
];

const MEMORY_CATEGORIES = [
  "Business Profile",
  "Products & Services",
  "Target Audience",
  "Brand Guidelines",
  "Brand Voice",
  "Marketing Strategy",
  "Customer FAQs",
  "Business Objectives",
  "Previous AI Tasks",
  "Approved Decisions",
  "Employee Memory",
];

export function HumanApprovalsView({ workforce, onDecision, onUpdatePolicies }) {
  const [notes, setNotes] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [savingPolicy, setSavingPolicy] = useState(false);
  const [policyDraft, setPolicyDraft] = useState(workforce?.approvalPolicy || {});

  useEffect(() => {
    if (workforce?.approvalPolicy) {
      setPolicyDraft(workforce.approvalPolicy);
    }
  }, [workforce?.approvalPolicy]);

  const approvals = workforce?.approvals || [];
  const pending = approvals.filter((a) => a.status === "Pending Approval");
  const history = approvals.filter((a) => a.status !== "Pending Approval");

  const handleToggleRule = async (key) => {
    const next = { ...policyDraft, [key]: !policyDraft[key] };
    setPolicyDraft(next);
    setSavingPolicy(true);
    await onUpdatePolicies(next);
    setSavingPolicy(false);
  };

  return (
    <div className="space-y-6 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            Governance & Compliance
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-[#0097B2]" />
            <span>Human Approval Queue & Policies</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Read-only analysis and internal drafting execute autonomously. Sensitive external, financial, or bulk mutations pause here for explicit approval.
          </p>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#0B2545]">
            Awaiting Human Decision ({pending.length})
          </h2>
        </div>

        {pending.length === 0 ? (
          <div className="gos-card p-6 text-center space-y-1.5 bg-white">
            <CheckCircle2 className="w-7 h-7 text-[#16A36A] mx-auto" />
            <div className="text-sm font-bold text-[#0B2545]">All Clear — No Actions Pending Approval</div>
            <p className="text-xs text-[#718096]">
              When an AI employee proposes publishing posts, launching paid campaigns, or modifying records externally, it will appear here with full audit details.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map((item) => {
              const busy = busyId === item.id;
              return (
                <div key={item.id} className="gos-card p-5 border-amber-200 bg-amber-50/20 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                          Pending Approval
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white border border-[#E5EDF1] text-[10px] font-semibold text-[#0B2545]">
                          Tool: {item.actionType}
                        </span>
                        <span className="text-[11px] text-[#718096]">
                          Requested by <strong className="text-[#0B2545]">{item.employeeName}</strong>
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#0B2545]">{item.title}</h3>
                      <p className="text-xs text-[#172B3A] leading-relaxed">{item.summary}</p>
                    </div>
                  </div>

                  {item.payload && (
                    <pre className="p-3 rounded-xl bg-white border border-[#E5EDF1] text-[11px] text-[#172B3A] whitespace-pre-wrap overflow-x-auto max-h-40">
                      {JSON.stringify(item.payload, null, 2)}
                    </pre>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5EDF1]">
                    <input
                      type="text"
                      value={notes[item.id] || ""}
                      onChange={(e) => setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      placeholder="Optional reviewer note / audit comment..."
                      className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white text-xs"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusyId(item.id);
                        await onDecision({ id: item.id, decision: "approve", reviewNote: notes[item.id] || "" });
                        setBusyId(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#16A36A] hover:bg-[#128757] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>Approve & Execute</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusyId(item.id);
                        await onDecision({ id: item.id, decision: "reject", reviewNote: notes[item.id] || "" });
                        setBusyId(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-white border border-[#DC5656]/40 hover:bg-[#FCEEEE] text-[#DC5656] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Policy Switches */}
      <div className="gos-card p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#0B2545]">Configurable Approval Policy Rules</h2>
            <p className="text-xs text-[#718096]">Control which sensitive operations require explicit human sign-off before execution.</p>
          </div>
          {savingPolicy && (
            <span className="text-[11px] font-semibold text-[#0097B2] flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" /> Saving...
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {APPROVAL_POLICY_LABELS.map((rule) => {
            const enabled = policyDraft[rule.key] !== false;
            return (
              <div
                key={rule.key}
                className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0B2545]">{rule.label}</span>
                    <span className="px-1.5 py-0.5 rounded bg-white border border-[#E5EDF1] text-[9px] font-bold text-[#718096] uppercase">
                      {rule.risk}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#718096] mt-0.5">{rule.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleRule(rule.key)}
                  className={`gos-toggle-switch shrink-0 ${enabled ? "on" : ""}`}
                  aria-label={`Toggle ${rule.label}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Audit History */}
      <div className="gos-card p-5 space-y-3">
        <h2 className="text-sm font-bold text-[#0B2545]">Approval History & Execution Audit Trail</h2>
        {history.length === 0 ? (
          <p className="text-xs text-[#718096]">No completed approval reviews yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5EDF1] text-[10px] uppercase text-[#718096]">
                  <th className="py-2 pr-3">Action</th>
                  <th className="py-2 pr-3">Employee</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Reviewer</th>
                  <th className="py-2 pr-3">Notes / Outcome</th>
                  <th className="py-2">Reviewed At</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-b border-[#F1F5F8]">
                    <td className="py-2.5 pr-3 font-semibold text-[#0B2545]">{h.title}</td>
                    <td className="py-2.5 pr-3 text-[#718096]">{h.employeeName}</td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          h.status === "Approved & Executed"
                            ? "bg-[#E9F8F1] text-[#16A36A]"
                            : "bg-[#FCEEEE] text-[#DC5656]"
                        }`}
                      >
                        {h.status}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[#0B2545]">{h.reviewerName || "Owner"}</td>
                    <td className="py-2.5 pr-3 text-[#718096] max-w-xs truncate">{h.executionResult || h.reviewNote || "—"}</td>
                    <td className="py-2.5 text-[#718096] whitespace-nowrap">
                      {h.reviewedAt ? new Date(h.reviewedAt).toLocaleString() : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function SharedBusinessMemoryView({
  workforce,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
}) {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [scopeFilter, setScopeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [modalEntry, setModalEntry] = useState(null);

  const memory = workforce?.memory || [];
  const employees = workforce?.employees || [];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return memory.filter((m) => {
      if (scopeFilter !== "all" && (m.scope || "shared") !== scopeFilter) return false;
      if (categoryFilter !== "All" && m.category !== categoryFilter) return false;
      if (!q) return true;
      return m.title?.toLowerCase().includes(q) || m.content?.toLowerCase().includes(q);
    });
  }, [memory, scopeFilter, categoryFilter, search]);

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            Shared Workspace Context
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Database className="w-6 h-6 text-[#0097B2]" />
            <span>Shared Business Memory & Knowledge Base</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Maintain verified brand voice, offers, target audience, FAQs, and approved strategic decisions accessible by authorized AI employees.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setModalEntry({
              title: "",
              content: "",
              category: "Brand Guidelines",
              scope: "shared",
              employeeKey: employees[0]?.employeeKey || "",
            })
          }
          className="px-4 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007C93] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Business Knowledge</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={scopeFilter}
            onChange={(e) => setScopeFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E5EDF1] bg-white text-xs font-semibold text-[#0B2545]"
          >
            <option value="all">All Scopes ({memory.length})</option>
            <option value="shared">Shared Workspace</option>
            <option value="employee">Employee-Specific</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E5EDF1] bg-white text-xs font-semibold text-[#0B2545]"
          >
            <option value="All">All Categories</option>
            {MEMORY_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search knowledge..."
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[#E5EDF1] bg-white focus:outline-none focus:border-[#0097B2]"
          />
        </div>
      </div>

      {/* Knowledge Cards */}
      {filtered.length === 0 ? (
        <div className="gos-card p-8 text-center space-y-2">
          <div className="text-sm font-bold text-[#0B2545]">No stored business knowledge found</div>
          <p className="text-xs text-[#718096]">Add brand voice, offers, FAQs, or target buyer insights so every AI employee executes in alignment.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const empName = item.employeeKey
              ? employees.find((e) => e.employeeKey === item.employeeKey)?.name || item.employeeKey
              : null;
            return (
              <div key={item.id} className="gos-card p-5 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] text-[10px] font-bold">
                        {item.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F5F9FB] border border-[#E5EDF1] text-[10px] font-semibold text-[#0B2545]">
                        {item.scope === "employee" ? `Employee: ${empName}` : "Shared Workspace"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setModalEntry({ ...item })}
                        className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#0B2545] cursor-pointer"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteMemory(item.id)}
                        className="p-1.5 rounded-lg hover:bg-[#FCEEEE] text-[#DC5656] cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B2545]">{item.title}</h3>
                  <p className="text-xs text-[#172B3A] whitespace-pre-wrap leading-relaxed">{item.content}</p>
                </div>
                <div className="text-[10px] text-[#718096] pt-2 border-t border-[#F1F5F8] flex justify-between">
                  <span>Added by {item.createdBy || "Workspace Owner"}</span>
                  <span>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalEntry && (
        <MemoryEditorModal
          entry={modalEntry}
          employees={employees}
          onClose={() => setModalEntry(null)}
          onSave={async (payload) => {
            if (payload.id) {
              await onUpdateMemory(payload);
            } else {
              await onAddMemory(payload);
            }
            setModalEntry(null);
          }}
        />
      )}
    </div>
  );
}

function MemoryEditorModal({ entry, employees, onClose, onSave }) {
  const [form, setForm] = useState({
    id: entry.id || null,
    scope: entry.scope || "shared",
    employeeKey: entry.employeeKey || employees[0]?.employeeKey || "",
    category: entry.category || "Brand Guidelines",
    title: entry.title || "",
    content: entry.content || "",
  });
  const [saving, setSaving] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B2545]/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E5EDF1] shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B2545]">
            {form.id ? "Update Knowledge Entry" : "Add Business Knowledge"}
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!form.title.trim() || !form.content.trim()) return;
            setSaving(true);
            await onSave(form);
            setSaving(false);
          }}
          className="p-5 space-y-3 text-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
              >
                {MEMORY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Memory Scope</label>
              <select
                value={form.scope}
                disabled={Boolean(form.id)}
                onChange={(e) => setForm({ ...form, scope: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white disabled:bg-slate-50"
              >
                <option value="shared">Shared Business Memory</option>
                <option value="employee">Employee-Specific Memory</option>
              </select>
            </div>
          </div>

          {form.scope === "employee" && !form.id && (
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Target AI Employee</label>
              <select
                value={form.employeeKey}
                onChange={(e) => setForm({ ...form, employeeKey: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
              >
                {employees.map((emp) => (
                  <option key={emp.employeeKey} value={emp.employeeKey}>
                    {emp.name} ({emp.designation})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Ideal Buyer Persona & Core Offer"
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Verified Knowledge Content *</label>
            <textarea
              required
              rows={4}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Write verified facts, positioning rules, pricing notes, or FAQs..."
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E5EDF1]">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#DCE6EB] font-semibold">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Knowledge</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const ROUTING_CATEGORIES = [
  { key: "strategy", label: "Growth Strategy & Business Management" },
  { key: "marketing", label: "Marketing, Content & SEO" },
  { key: "sales", label: "Sales & Lead Qualification" },
  { key: "research", label: "Market & Competitor Research" },
  { key: "operations", label: "Operations & Fast Workflows" },
];

export function AiProvidersSettingsView({
  workforce,
  onSaveProviderConfig,
  onEvaluateModels,
}) {
  const cfg = workforce?.providerConfig || {};
  const modelCatalog = workforce?.modelCatalog || { gemini: [], openai: [] };
  const usageLogs = workforce?.usageLogs || [];

  const [preferredProvider, setPreferredProvider] = useState(cfg.preferredProvider || "gemini");
  const [fallbackEnabled, setFallbackEnabled] = useState(cfg.fallbackEnabled !== false);
  const [fallbackProvider, setFallbackProvider] = useState(cfg.fallbackProvider || "openai");
  const [monthlyTokenBudget, setMonthlyTokenBudget] = useState(cfg.monthlyTokenBudget || 2000000);
  const [monthlyCostCapUsd, setMonthlyCostCapUsd] = useState(cfg.monthlyCostCapUsd || 25);
  const [maxTaskDurationMs, setMaxTaskDurationMs] = useState(cfg.maxTaskDurationMs || 25000);
  const [retryCount, setRetryCount] = useState(cfg.retryCount ?? 1);
  const [modelsEnabled, setModelsEnabled] = useState(cfg.modelsEnabled || {});
  const [taskRouting, setTaskRouting] = useState(cfg.taskRouting || {});
  const [geminiKeyInput, setGeminiKeyInput] = useState("");
  const [openaiKeyInput, setOpenaiKeyInput] = useState("");
  const [saving, setSaving] = useState(false);

  const [evalPrompt, setEvalPrompt] = useState(
    "Provide 2 concrete steps to convert local website visitors into qualified WhatsApp consultations."
  );
  const [evalRunning, setEvalRunning] = useState(false);
  const [evalResults, setEvalResults] = useState([]);

  useEffect(() => {
    if (workforce?.providerConfig) {
      const c = workforce.providerConfig;
      setPreferredProvider(c.preferredProvider || "gemini");
      setFallbackEnabled(c.fallbackEnabled !== false);
      setFallbackProvider(c.fallbackProvider || "openai");
      setMonthlyTokenBudget(c.monthlyTokenBudget || 2000000);
      setMonthlyCostCapUsd(c.monthlyCostCapUsd || 25);
      setMaxTaskDurationMs(c.maxTaskDurationMs || 25000);
      setRetryCount(c.retryCount ?? 1);
      setModelsEnabled(c.modelsEnabled || {});
      setTaskRouting(c.taskRouting || {});
    }
  }, [workforce?.providerConfig]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await onSaveProviderConfig({
      preferredProvider,
      fallbackEnabled,
      fallbackProvider,
      monthlyTokenBudget: Number(monthlyTokenBudget),
      monthlyCostCapUsd: Number(monthlyCostCapUsd),
      maxTaskDurationMs: Number(maxTaskDurationMs),
      retryCount: Number(retryCount),
      modelsEnabled,
      taskRouting,
      ...(geminiKeyInput.trim() && { geminiApiKey: geminiKeyInput.trim() }),
      ...(openaiKeyInput.trim() && { openaiApiKey: openaiKeyInput.trim() }),
    });
    setGeminiKeyInput("");
    setOpenaiKeyInput("");
    setSaving(false);
  };

  const handleRunEval = async () => {
    setEvalRunning(true);
    const res = await onEvaluateModels({
      prompt: evalPrompt,
      targets: [
        { provider: "gemini", model: "gemini-2.5-flash" },
        { provider: "openai", model: "gpt-4o-mini" },
      ],
    });
    if (res?.evaluations) setEvalResults(res.evaluations);
    setEvalRunning(false);
  };

  const allModels = [...(modelCatalog.gemini || []).map((m) => ({ ...m, provider: "gemini" })), ...(modelCatalog.openai || []).map((m) => ({ ...m, provider: "openai" }))];

  return (
    <div className="space-y-6 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            Multi-Provider AI Infrastructure
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-[#0097B2]" />
            <span>AI Providers, Model Router & Usage Governance</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Configure Google Gemini and OpenAI API credentials securely, control task-based routing, fallback policies, and monthly cost limits.
          </p>
        </div>
      </div>

      {/* Security Banner */}
      <div className="p-3.5 rounded-xl bg-[#E6F6F9]/70 border border-[#0097B2]/30 flex items-center gap-2.5 text-xs text-[#0B2545]">
        <Lock className="w-4 h-4 text-[#0097B2] shrink-0" />
        <span>
          <strong>Zero Credential Exposure:</strong> API keys entered here are encrypted server-side with <strong>AES-256-GCM</strong> and never sent back to browser code. Models access data strictly through permission-checked workspace tools.
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Credentials & General Routing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="gos-card p-5 space-y-4 text-xs">
            <h2 className="text-sm font-bold text-[#0B2545] flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-[#0097B2]" />
              <span>Encrypted Provider Credentials</span>
            </h2>

            <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0B2545]">Google Gemini API Key</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.credentials?.gemini?.configured ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-sky-50 text-sky-700"}`}>
                  {cfg.credentials?.gemini?.hasWorkspaceKey
                    ? `Custom Key: ${cfg.credentials.gemini.keyHint}`
                    : cfg.credentials?.gemini?.configured
                    ? "Platform Key Active"
                    : "Not Set"}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={geminiKeyInput}
                  onChange={(e) => setGeminiKeyInput(e.target.value)}
                  placeholder="Enter workspace Gemini API key (AIza...) to override"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
                />
                {cfg.credentials?.gemini?.hasWorkspaceKey && (
                  <button
                    type="button"
                    onClick={() => onSaveProviderConfig({ clearGeminiKey: true })}
                    className="px-3 py-2 rounded-xl border border-[#DC5656]/40 text-[#DC5656] font-semibold cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0B2545]">OpenAI API Key</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.credentials?.openai?.configured ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-slate-100 text-slate-600"}`}>
                  {cfg.credentials?.openai?.hasWorkspaceKey
                    ? `Custom Key: ${cfg.credentials.openai.keyHint}`
                    : cfg.credentials?.openai?.configured
                    ? "Platform Key Active"
                    : "Not Configured"}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={openaiKeyInput}
                  onChange={(e) => setOpenaiKeyInput(e.target.value)}
                  placeholder="Enter workspace OpenAI API key (sk-...)"
                  className="flex-1 px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
                />
                {cfg.credentials?.openai?.hasWorkspaceKey && (
                  <button
                    type="button"
                    onClick={() => onSaveProviderConfig({ clearOpenaiKey: true })}
                    className="px-3 py-2 rounded-xl border border-[#DC5656]/40 text-[#DC5656] font-semibold cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Budgets, Retries & Fallback */}
          <div className="gos-card p-5 space-y-4 text-xs">
            <h2 className="text-sm font-bold text-[#0B2545] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0097B2]" />
              <span>Reliability, Fallback & Budget Controls</span>
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Preferred Provider</label>
                <select
                  value={preferredProvider}
                  onChange={(e) => setPreferredProvider(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
                >
                  <option value="gemini">Google Gemini</option>
                  <option value="openai">OpenAI</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Fallback Provider</label>
                <select
                  value={fallbackProvider}
                  disabled={!fallbackEnabled}
                  onChange={(e) => setFallbackProvider(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white disabled:bg-slate-50"
                >
                  <option value="openai">OpenAI</option>
                  <option value="gemini">Google Gemini</option>
                </select>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={fallbackEnabled}
                onChange={(e) => setFallbackEnabled(e.target.checked)}
                className="accent-[#0097B2]"
              />
              <span className="font-semibold text-[#0B2545]">
                Enable automatic cross-provider failover if primary provider fails
              </span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[10px] font-semibold text-[#718096] mb-1">Token Cap / mo</label>
                <input
                  type="number"
                  value={monthlyTokenBudget}
                  onChange={(e) => setMonthlyTokenBudget(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#718096] mb-1">Cost Cap (USD)</label>
                <input
                  type="number"
                  value={monthlyCostCapUsd}
                  onChange={(e) => setMonthlyCostCapUsd(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#718096] mb-1">Timeout (ms)</label>
                <input
                  type="number"
                  value={maxTaskDurationMs}
                  onChange={(e) => setMaxTaskDurationMs(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#718096] mb-1">Max Retries</label>
                <input
                  type="number"
                  min={0}
                  max={3}
                  value={retryCount}
                  onChange={(e) => setRetryCount(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Task-Based Routing + Model Availability */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
          <div className="gos-card p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#0B2545]">Task-Based Model Routing</h3>
            <div className="space-y-2.5">
              {ROUTING_CATEGORIES.map((cat) => {
                const current = taskRouting[cat.key] || { provider: "gemini", model: "gemini-2.5-flash" };
                const providerModels = modelCatalog[current.provider] || modelCatalog.gemini || [];
                return (
                  <div key={cat.key} className="p-2.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#0B2545]">{cat.label}</span>
                    <div className="flex items-center gap-1.5">
                      <select
                        value={current.provider}
                        onChange={(e) => {
                          const p = e.target.value;
                          const defModel = modelCatalog[p]?.[0]?.id || "gemini-2.5-flash";
                          setTaskRouting((prev) => ({ ...prev, [cat.key]: { provider: p, model: defModel } }));
                        }}
                        className="px-2 py-1 rounded-lg border border-[#DCE6EB] bg-white text-[11px]"
                      >
                        <option value="gemini">Gemini</option>
                        <option value="openai">OpenAI</option>
                      </select>
                      <select
                        value={current.model}
                        onChange={(e) =>
                          setTaskRouting((prev) => ({
                            ...prev,
                            [cat.key]: { ...current, model: e.target.value },
                          }))
                        }
                        className="px-2 py-1 rounded-lg border border-[#DCE6EB] bg-white text-[11px]"
                      >
                        {providerModels.map((m) => (
                          <option key={m.id} value={m.id}>{m.id}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="gos-card p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#0B2545]">Model Availability & Cost Catalog</h3>
            <div className="space-y-2 max-h-72 overflow-y-auto gos-scrollbar pr-1">
              {allModels.map((m) => {
                const enabled = modelsEnabled[m.id] !== false;
                return (
                  <div key={m.id} className="p-2.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-[#0B2545]">
                        {m.label} <span className="text-[10px] uppercase text-[#0097B2]">({m.provider})</span>
                      </div>
                      <div className="text-[10px] text-[#718096]">
                        In: ${m.inputPer1M}/1M · Out: ${m.outputPer1M}/1M · Speed: {m.speed}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModelsEnabled((prev) => ({ ...prev, [m.id]: !enabled }))}
                      className={`gos-toggle-switch shrink-0 ${enabled ? "on" : ""}`}
                      aria-label={`Toggle ${m.id}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007C93] text-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
          >
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Save Provider Credentials & Router Settings</span>
          </button>
        </div>
      </form>

      {/* Side-by-Side Live Model Evaluation Bench */}
      <div className="gos-card p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#0B2545] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#0097B2]" />
              <span>Model Evaluation Bench (Gemini vs OpenAI)</span>
            </h2>
            <p className="text-[11px] text-[#718096]">Compare response quality, latency, and estimated API cost live before setting routing rules.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={evalPrompt}
            onChange={(e) => setEvalPrompt(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
          />
          <button
            type="button"
            disabled={evalRunning}
            onClick={handleRunEval}
            className="px-4 py-2 rounded-xl bg-[#0B2545] text-white font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            {evalRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5 text-[#0097B2]" />}
            <span>Run Side-by-Side Evaluation</span>
          </button>
        </div>

        {evalResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evalResults.map((ev, i) => {
              const isOk = ev.status === "SUCCESS" || ev.status === "ok";
              return (
                <div key={i} className="p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#0B2545] uppercase">
                      {ev.provider} · {ev.model}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${isOk ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-amber-50 text-amber-800 border border-amber-200"}`}>
                      {isOk ? `${ev.latencyMs}ms · $${Number(ev.estimatedCostUsd || 0).toFixed(5)}` : "Key Required / Unavailable"}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#172B3A] whitespace-pre-wrap leading-relaxed">
                    {isOk ? ev.output : ev.error}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Usage Logs */}
      <div className="gos-card p-5 space-y-3 text-xs">
        <h2 className="text-sm font-bold text-[#0B2545]">Recent AI Token & Cost Ledger ({usageLogs.length})</h2>
        {usageLogs.length === 0 ? (
          <p className="text-[#718096]">No AI execution calls logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5EDF1] text-[10px] uppercase text-[#718096]">
                  <th className="py-2 pr-3">Employee</th>
                  <th className="py-2 pr-3">Provider / Model</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Tokens</th>
                  <th className="py-2 pr-3">Cost (USD)</th>
                  <th className="py-2 pr-3">Latency</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {usageLogs.slice(0, 20).map((l, idx) => (
                  <tr key={l.id || idx} className="border-b border-[#F1F5F8]">
                    <td className="py-2 pr-3 font-semibold text-[#0B2545]">{l.employeeKey}</td>
                    <td className="py-2 pr-3 text-[#0097B2] font-medium">{l.provider} · {l.model}</td>
                    <td className="py-2 pr-3 text-[#718096]">{l.taskCategory}</td>
                    <td className="py-2 pr-3 text-[#0B2545]">{(l.totalTokens || 0).toLocaleString()}</td>
                    <td className="py-2 pr-3 text-[#0B2545]">${Number(l.estimatedCostUsd || 0).toFixed(5)}</td>
                    <td className="py-2 pr-3 text-[#718096]">{l.latencyMs || 0} ms</td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${l.status === "success" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#FCEEEE] text-[#DC5656]"}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
