"use client";

import React, { useState, useMemo } from "react";
import {
  Cpu,
  UsersRound,
  ListChecks,
  ShieldAlert,
  Sparkles,
  Play,
  RefreshCw,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Search,
  Trash2,
  Briefcase,
  Activity,
  DollarSign,
  Coins,
  UserPlus,
  ArrowRight,
  RotateCcw,
  Ban,
  X,
} from "lucide-react";

const STATUS_BADGE = {
  Pending: "bg-slate-100 text-slate-700 border-slate-200",
  Assigned: "bg-sky-50 text-sky-700 border-sky-200",
  "In Progress": "bg-[#E6F6F9] text-[#0097B2] border-[#0097B2]/30",
  "Awaiting Approval": "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-[#E9F8F1] text-[#16A36A] border-[#16A36A]/25",
  Failed: "bg-[#FCEEEE] text-[#DC5656] border-[#DC5656]/25",
  Cancelled: "bg-slate-100 text-slate-500 border-slate-200",
};

const ALL_TASK_STATUSES = [
  "All",
  "Pending",
  "Assigned",
  "In Progress",
  "Awaiting Approval",
  "Completed",
  "Failed",
  "Cancelled",
];

const ALL_KNOWLEDGE_SCOPES = [
  "Business Profile",
  "Products & Services",
  "Target Audience",
  "Brand Guidelines",
  "Brand Voice",
  "Marketing Strategy",
  "Customer FAQs",
  "Business Objectives",
  "Approved Decisions",
];

const QUICK_MANAGER_PROMPTS = [
  "AI Growth Manager, analyze my business and prepare this month's growth strategy.",
  "Audit our online presence, identify top conversion leaks, and prepare a social & review campaign draft for approval.",
  "Review our CRM pipeline and design a 14-day WhatsApp & lead qualification plan.",
];

export function AiWorkforceDashboardView({
  workforce,
  business,
  onOrchestrate,
  onRefresh,
  onNavigateTab,
}) {
  const [instruction, setInstruction] = useState(QUICK_MANAGER_PROMPTS[0]);
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [latestResult, setLatestResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const employees = workforce?.employees || [];
  const tasks = workforce?.tasks || [];
  const approvals = workforce?.approvals || [];
  const usageLogs = workforce?.usageLogs || [];
  const orchestrations = workforce?.orchestrations || [];
  const providerConfig = workforce?.providerConfig;

  const stats = useMemo(() => {
    const activeEmps = employees.filter((e) => e.status !== "Paused").length;
    const inProgressTasks = tasks.filter((t) => ["In Progress", "Assigned"].includes(t.status)).length;
    const completedTasks = tasks.filter((t) => t.status === "Completed").length;
    const pendingApprovals = approvals.filter((a) => a.status === "Pending Approval").length;
    const failedTasks = tasks.filter((t) => t.status === "Failed").length;
    const totalTokens = usageLogs.reduce((acc, l) => acc + (Number(l.totalTokens) || 0), 0);
    const totalCostUsd = usageLogs.reduce((acc, l) => acc + (Number(l.estimatedCostUsd) || 0), 0);
    return {
      totalEmps: employees.length,
      activeEmps,
      inProgressTasks,
      completedTasks,
      pendingApprovals,
      failedTasks,
      totalTokens,
      totalCostUsd,
    };
  }, [employees, tasks, approvals, usageLogs]);

  const activeOrch = latestResult?.orchestration || orchestrations[0] || null;
  const activeBrief = latestResult?.unifiedBrief || activeOrch?.unifiedBrief || "";
  const activeSubtasks = latestResult?.tasks || (activeOrch?.taskIds?.length ? tasks.filter((t) => activeOrch.taskIds.includes(t.id)) : []);

  const deptCounts = useMemo(() => {
    const map = {};
    for (const emp of employees) {
      const d = emp.department || "Custom";
      map[d] = (map[d] || 0) + 1;
    }
    return Object.entries(map);
  }, [employees]);

  const handleRunOrchestrator = async (e) => {
    e.preventDefault();
    if (!instruction.trim()) return;
    setIsOrchestrating(true);
    setErrorMsg("");
    try {
      const res = await onOrchestrate(instruction.trim());
      if (res?.success) {
        setLatestResult(res);
      } else {
        setErrorMsg(res?.error || "Orchestration could not complete.");
      }
    } catch (err) {
      setErrorMsg(err?.message || "Failed to contact AI Growth Manager.");
    } finally {
      setIsOrchestrating(false);
    }
  };

  return (
    <div className="space-y-6 gos-view-animate">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            SM NextGen AI Workforce™
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Cpu className="w-6 h-6 text-[#0097B2]" />
            <span>AI Workforce Operating Hub</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Direct your specialized AI team for {business?.name || "your workspace"} using authorized tools, shared business memory, and human approval guardrails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={async () => {
              setIsRefreshing(true);
              await onRefresh?.();
              setIsRefreshing(false);
            }}
            className="px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white hover:bg-[#F5F9FB] text-xs font-semibold text-[#0B2545] flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#0097B2] ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Refresh Telemetry</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("ai-approvals")}
            className="px-3 py-2 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-xs font-semibold text-amber-800 flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Pending Approvals ({stats.pendingApprovals})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("ai-providers")}
            className="px-3 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0097B2]" />
            <span>Router: {(providerConfig?.preferredProvider || "gemini").toUpperCase()}</span>
          </button>
        </div>
      </div>

      {/* 8 Required KPI Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiMiniCard
          label="Total AI Employees"
          value={stats.totalEmps}
          sub="Across 4 departments + custom"
          icon={UsersRound}
          onClick={() => onNavigateTab("ai-employees")}
        />
        <KpiMiniCard
          label="Active Employees"
          value={stats.activeEmps}
          sub="Ready for orchestration"
          icon={CheckCircle2}
          accent="text-[#16A36A]"
          onClick={() => onNavigateTab("ai-employees")}
        />
        <KpiMiniCard
          label="Tasks In Progress"
          value={stats.inProgressTasks}
          sub="Active or assigned"
          icon={Activity}
          accent="text-[#0097B2]"
          onClick={() => onNavigateTab("ai-tasks")}
        />
        <KpiMiniCard
          label="Completed Tasks"
          value={stats.completedTasks}
          sub="Delivered to workspace"
          icon={ListChecks}
          accent="text-[#16A36A]"
          onClick={() => onNavigateTab("ai-tasks")}
        />
        <KpiMiniCard
          label="Pending Approvals"
          value={stats.pendingApprovals}
          sub="Human review required"
          icon={ShieldAlert}
          accent={stats.pendingApprovals > 0 ? "text-amber-600" : "text-[#0B2545]"}
          onClick={() => onNavigateTab("ai-approvals")}
        />
        <KpiMiniCard
          label="Failed Tasks"
          value={stats.failedTasks}
          sub="Retryable with fallback"
          icon={XCircle}
          accent={stats.failedTasks > 0 ? "text-[#DC5656]" : "text-[#718096]"}
          onClick={() => onNavigateTab("ai-tasks")}
        />
        <KpiMiniCard
          label="AI Token Usage"
          value={stats.totalTokens.toLocaleString()}
          sub={`Cap: ${((providerConfig?.monthlyTokenBudget || 2000000) / 1000).toFixed(0)}k / mo`}
          icon={Coins}
          onClick={() => onNavigateTab("ai-providers")}
        />
        <KpiMiniCard
          label="Estimated API Cost"
          value={`$${stats.totalCostUsd.toFixed(4)}`}
          sub={`≈ ₹${Math.max(0, Math.round(stats.totalCostUsd * 85))} INR logged`}
          icon={DollarSign}
          accent="text-[#0B2545]"
          onClick={() => onNavigateTab("ai-providers")}
        />
      </div>

      {/* Central AI Growth Manager Command Console */}
      <div className="gos-card p-5 sm:p-6 border-[#0097B2]/30 bg-gradient-to-br from-white via-[#F5F9FB]/60 to-[#E6F6F9]/40 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0B2545] to-[#0097B2] text-white font-bold text-sm flex items-center justify-center shadow-sm shrink-0">
              AM
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-bold text-[#0B2545]">
                  Aarav Mehta — Central AI Business Growth Manager
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] text-[10px] font-bold uppercase tracking-wider">
                  Multi-Wave Orchestrator
                </span>
              </div>
              <p className="text-xs text-[#718096]">
                Issue a goal in plain language. Aarav breaks it into specialist tasks, runs Wave 1 & Wave 2 handoffs, and brings sensitive actions for approval.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleRunOrchestrator} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder='e.g. "AI Growth Manager, analyze my business and prepare this month&#39;s growth strategy."'
              className="flex-1 px-4 py-3 rounded-xl border border-[#DCE6EB] bg-white text-xs sm:text-sm text-[#0B2545] focus:outline-none focus:border-[#0097B2] shadow-sm"
            />
            <button
              type="submit"
              disabled={isOrchestrating || !instruction.trim()}
              className="px-5 py-3 rounded-xl bg-[#0097B2] hover:bg-[#007C93] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shrink-0 shadow-sm"
            >
              {isOrchestrating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Delegating & Running Specialists...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Delegate to AI Workforce</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-[#718096] mr-1">Try prompt:</span>
            {QUICK_MANAGER_PROMPTS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setInstruction(q)}
                className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#E6F6F9] border border-[#E5EDF1] text-[11px] text-[#0B2545] transition cursor-pointer truncate max-w-xs"
              >
                {q}
              </button>
            ))}
          </div>
        </form>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-[#FCEEEE] border border-[#DC5656]/30 text-xs text-[#DC5656] font-medium">
            {errorMsg}
          </div>
        )}

        {/* Unified Manager Executive Plan + Delegated Subtasks */}
        {activeOrch && (
          <div className="pt-3 border-t border-[#E5EDF1] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#0B2545]">
                Latest Orchestration: <span className="font-normal text-[#718096]">“{activeOrch.instruction}”</span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                  activeOrch.status === "Awaiting Human Approval"
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-[#E9F8F1] text-[#16A36A] border-[#16A36A]/25"
                }`}
              >
                {activeOrch.status}
              </span>
            </div>

            {activeBrief && (
              <div className="p-4 rounded-xl bg-white border border-[#E5EDF1] space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0097B2]">
                  Unified Executive Growth Brief (Compiled by AI Growth Manager)
                </div>
                <div className="text-xs text-[#172B3A] whitespace-pre-wrap leading-relaxed">
                  {activeBrief}
                </div>
              </div>
            )}

            {activeSubtasks.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeSubtasks.map((st) => (
                  <div key={st.id} className="p-3.5 rounded-xl bg-white border border-[#E5EDF1] space-y-2 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0097B2]">
                          Wave {st.wave || 1} · {st.department || "Specialist"}
                        </span>
                        <h4 className="text-xs font-bold text-[#0B2545] mt-0.5">{st.title}</h4>
                        <div className="text-[11px] text-[#718096]">{st.employeeName}</div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${
                          STATUS_BADGE[st.status] || STATUS_BADGE.Pending
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>
                    {st.actualOutput && (
                      <p className="text-[11px] text-[#172B3A] line-clamp-4 whitespace-pre-wrap leading-relaxed flex-1">
                        {st.actualOutput}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F8] text-[10px] text-[#718096]">
                      <span>{st.modelUsed ? `${st.providerUsed || "ai"} · ${st.modelUsed}` : "Task queued"}</span>
                      <button
                        type="button"
                        onClick={() => onNavigateTab("ai-tasks")}
                        className="text-[#0097B2] font-semibold hover:underline cursor-pointer"
                      >
                        Inspect Logs →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Split: Department Roster Summary + Live Employee Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="gos-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0B2545] flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-[#0097B2]" />
              <span>Departments Roster</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("ai-employees")}
              className="text-xs font-semibold text-[#0097B2] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {deptCounts.map(([dept, count]) => (
              <div
                key={dept}
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]"
              >
                <span className="text-xs font-semibold text-[#0B2545]">{dept}</span>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5EDF1] text-[11px] font-bold text-[#0097B2]">
                  {count} AI {count === 1 ? "Employee" : "Employees"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 gos-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0B2545] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0097B2]" />
              <span>Employee Activity & Usage Timeline</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab("ai-tasks")}
              className="text-xs font-semibold text-[#0097B2] hover:underline cursor-pointer"
            >
              Full Task Board →
            </button>
          </div>

          {tasks.length === 0 && usageLogs.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#F5F9FB] border border-dashed border-[#DCE6EB] text-center text-xs text-[#718096]">
              No workforce tasks executed yet. Use the Central AI Growth Manager console above to launch your first multi-agent delegation.
            </div>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto gos-scrollbar pr-1">
              {tasks.slice(0, 8).map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-[#0B2545]">{t.employeeName}</span>
                      <span className="text-[10px] text-[#718096]">· {t.department}</span>
                    </div>
                    <div className="text-xs text-[#172B3A] font-medium truncate mt-0.5">{t.title}</div>
                    {t.executionLogs?.length > 0 && (
                      <div className="text-[10px] text-[#718096] mt-0.5 truncate">
                        {t.executionLogs[t.executionLogs.length - 1]?.event}
                      </div>
                    )}
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${
                      STATUS_BADGE[t.status] || STATUS_BADGE.Pending
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function KpiMiniCard({ label, value, sub, icon: Icon, accent = "text-[#0B2545]", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="gos-card p-4 text-left hover:border-[#0097B2]/50 transition cursor-pointer group"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold text-[#718096]">
        <span>{label}</span>
        <Icon className="w-4 h-4 text-[#0097B2] group-hover:scale-110 transition-transform" />
      </div>
      <div className={`text-2xl font-extrabold mt-1.5 tracking-tight ${accent}`}>{value}</div>
      <div className="text-[11px] text-[#718096] mt-0.5 truncate">{sub}</div>
    </button>
  );
}

export function AiEmployeesDirectoryView({
  workforce,
  onCreateEmployee,
  onUpdateEmployee,
  onAssignTask,
  showToast,
}) {
  const [selectedDept, setSelectedDept] = useState("All");
  const [search, setSearch] = useState("");
  const [editingEmp, setEditingEmp] = useState(null);
  const [modalTab, setModalTab] = useState("config");
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [assigningEmp, setAssigningEmp] = useState(null);
  const [saving, setSaving] = useState(false);

  const employees = workforce?.employees || [];
  const tasks = workforce?.tasks || [];
  const departments = workforce?.departments || ["Business Management", "Marketing", "Sales", "Research"];
  const toolCatalog = workforce?.toolCatalog || [];
  const modelCatalog = workforce?.modelCatalog || { gemini: [], openai: [] };

  const deptTabs = useMemo(() => {
    const hasCustom = employees.some((e) => e.department === "Custom" || e.isCustom);
    return ["All", ...departments, ...(hasCustom ? ["Custom"] : [])];
  }, [departments, employees]);

  const filteredEmployees = useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees.filter((e) => {
      if (selectedDept !== "All" && e.department !== selectedDept) return false;
      if (!q) return true;
      return (
        e.name?.toLowerCase().includes(q) ||
        e.designation?.toLowerCase().includes(q) ||
        e.jobDescription?.toLowerCase().includes(q)
      );
    });
  }, [employees, selectedDept, search]);

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            Configurable Digital Team
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <UsersRound className="w-6 h-6 text-[#0097B2]" />
            <span>AI Employees Directory ({employees.length})</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Configure roles, instructions, business knowledge scopes, authorized tools, and per-employee AI model routing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsHireOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007C93] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          <span>Hire Custom AI Employee</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {deptTabs.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setSelectedDept(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                selectedDept === d
                  ? "bg-[#0B2545] text-white"
                  : "bg-white border border-[#E5EDF1] text-[#0B2545] hover:bg-[#E6F6F9]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter AI employees..."
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-[#E5EDF1] bg-white focus:outline-none focus:border-[#0097B2]"
          />
        </div>
      </div>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredEmployees.map((emp) => {
          const isPaused = emp.status === "Paused";
          return (
            <div key={emp.id || emp.employeeKey} className="gos-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm shrink-0 ${
                        emp.isManager
                          ? "bg-gradient-to-br from-[#0B2545] to-[#0097B2] text-white"
                          : "bg-[#E6F6F9] text-[#0097B2]"
                      }`}
                    >
                      {emp.avatar || emp.name?.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-sm font-bold text-[#0B2545] truncate">{emp.name}</h3>
                        {emp.isManager && (
                          <span className="px-1.5 py-0.5 rounded bg-[#0B2545] text-white text-[9px] font-bold uppercase">
                            Manager
                          </span>
                        )}
                        {emp.isCustom && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 text-[9px] font-bold uppercase">
                            Custom
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[#0097B2] truncate">{emp.designation}</div>
                      <div className="text-[11px] text-[#718096]">{emp.department}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onUpdateEmployee({
                        id: emp.id,
                        employeeKey: emp.employeeKey,
                        status: isPaused ? "Active" : "Paused",
                      })
                    }
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border cursor-pointer shrink-0 ${
                      isPaused
                        ? "bg-slate-100 text-slate-600 border-slate-200"
                        : "bg-[#E9F8F1] text-[#16A36A] border-[#16A36A]/25"
                    }`}
                  >
                    {emp.status || "Active"}
                  </button>
                </div>

                <p className="text-xs text-[#172B3A] line-clamp-3 leading-relaxed">
                  {emp.jobDescription}
                </p>

                <div className="flex flex-wrap gap-1">
                  {(emp.knowledgeScopes || []).slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-md bg-[#F5F9FB] border border-[#E5EDF1] text-[10px] text-[#718096]"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#F1F5F8] text-center">
                  <div className="bg-[#F5F9FB] rounded-lg p-1.5">
                    <div className="text-xs font-bold text-[#0B2545]">{emp.tasksDone || 0}</div>
                    <div className="text-[9px] text-[#718096] uppercase">Done</div>
                  </div>
                  <div className="bg-[#F5F9FB] rounded-lg p-1.5">
                    <div className="text-xs font-bold text-[#0B2545]">{(emp.allowedTools || []).length}</div>
                    <div className="text-[9px] text-[#718096] uppercase">Tools</div>
                  </div>
                  <div className="bg-[#F5F9FB] rounded-lg p-1.5">
                    <div className="text-[11px] font-bold text-[#0097B2] truncate px-1">
                      {emp.modelProvider === "auto" ? "Router Auto" : emp.modelName || emp.modelProvider}
                    </div>
                    <div className="text-[9px] text-[#718096] uppercase">Model</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#E5EDF1]">
                <button
                  type="button"
                  onClick={() => {
                    setEditingEmp({ ...emp });
                    setModalTab("config");
                  }}
                  className="flex-1 px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white hover:bg-[#F5F9FB] text-xs font-semibold text-[#0B2545] cursor-pointer"
                >
                  Configure & Metrics
                </button>
                <button
                  type="button"
                  onClick={() => setAssigningEmp(emp)}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#0B2545] hover:bg-[#0097B2] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Assign Task
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Configure Employee + Performance Analytics Modal */}
      {editingEmp && (
        <EmployeeConfigModal
          emp={editingEmp}
          modalTab={modalTab}
          setModalTab={setModalTab}
          tasks={tasks.filter((t) => t.employeeKey === (editingEmp.employeeKey || editingEmp.agentKey))}
          departments={departments}
          toolCatalog={toolCatalog}
          modelCatalog={modelCatalog}
          saving={saving}
          onClose={() => setEditingEmp(null)}
          onSave={async (updatedFields) => {
            setSaving(true);
            await onUpdateEmployee(updatedFields);
            setSaving(false);
            setEditingEmp(null);
            showToast?.(`Saved configuration for ${updatedFields.name}!`);
          }}
        />
      )}

      {/* Hire Custom Employee Modal */}
      {isHireOpen && (
        <HireEmployeeModal
          departments={[...departments, "Custom"]}
          toolCatalog={toolCatalog}
          modelCatalog={modelCatalog}
          onClose={() => setIsHireOpen(false)}
          onCreate={async (payload) => {
            await onCreateEmployee(payload);
            setIsHireOpen(false);
          }}
        />
      )}

      {/* Quick Assign Task Modal */}
      {assigningEmp && (
        <CreateTaskModal
          employees={employees}
          defaultEmployeeKey={assigningEmp.employeeKey || assigningEmp.agentKey}
          onClose={() => setAssigningEmp(null)}
          onCreate={async (payload) => {
            await onAssignTask(payload);
            setAssigningEmp(null);
          }}
        />
      )}
    </div>
  );
}

function EmployeeConfigModal({
  emp,
  modalTab,
  setModalTab,
  tasks,
  departments,
  toolCatalog,
  modelCatalog,
  saving,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({
    id: emp.id,
    employeeKey: emp.employeeKey,
    name: emp.name || "",
    designation: emp.designation || "",
    department: emp.department || "Custom",
    jobDescription: emp.jobDescription || "",
    systemInstructions: emp.systemInstructions || "",
    responsibilitiesText: (emp.responsibilities || []).join("\n"),
    knowledgeScopes: emp.knowledgeScopes || [],
    allowedTools: emp.allowedTools || [],
    modelProvider: emp.modelProvider || "auto",
    modelName: emp.modelName || "auto",
    status: emp.status || "Active",
  });

  const toggleItem = (field, val) => {
    setForm((prev) => {
      const exists = prev[field].includes(val);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== val) : [...prev[field], val],
      };
    });
  };

  const modelsForProvider =
    form.modelProvider === "gemini"
      ? modelCatalog.gemini || []
      : form.modelProvider === "openai"
      ? modelCatalog.openai || []
      : [];

  return (
    <div className="fixed inset-0 z-50 bg-[#0B2545]/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E5EDF1] shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0B2545]">{emp.name} · {emp.designation}</h3>
            <p className="text-xs text-[#718096]">{emp.department} Department</p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 border-b border-[#E5EDF1] flex gap-2">
          <button
            type="button"
            onClick={() => setModalTab("config")}
            className={`px-3 py-2 text-xs font-semibold border-b-2 cursor-pointer ${
              modalTab === "config" ? "border-[#0097B2] text-[#0097B2]" : "border-transparent text-[#718096]"
            }`}
          >
            Profile, Instructions & Tool Permissions
          </button>
          <button
            type="button"
            onClick={() => setModalTab("performance")}
            className={`px-3 py-2 text-xs font-semibold border-b-2 cursor-pointer ${
              modalTab === "performance" ? "border-[#0097B2] text-[#0097B2]" : "border-transparent text-[#718096]"
            }`}
          >
            Performance Analytics & Task History ({tasks.length})
          </button>
        </div>

        <div className="p-5 overflow-y-auto gos-scrollbar flex-1 space-y-4 text-xs">
          {modalTab === "config" ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Employee Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Designation</label>
                  <input
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Department</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
                  >
                    {[...departments, "Custom"].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Job Description</label>
                <textarea
                  rows={2}
                  value={form.jobDescription}
                  onChange={(e) => setForm({ ...form, jobDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">System Instructions</label>
                <textarea
                  rows={3}
                  value={form.systemInstructions}
                  onChange={(e) => setForm({ ...form, systemInstructions: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Model Provider Override</label>
                  <select
                    value={form.modelProvider}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        modelProvider: e.target.value,
                        modelName:
                          e.target.value === "gemini"
                            ? modelCatalog.gemini?.[0]?.id || "gemini-2.5-flash"
                            : e.target.value === "openai"
                            ? modelCatalog.openai?.[0]?.id || "gpt-4o-mini"
                            : "auto",
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
                  >
                    <option value="auto">Automatic (Central AI Router)</option>
                    <option value="gemini">Google Gemini API</option>
                    <option value="openai">OpenAI API</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Selected Model</label>
                  <select
                    disabled={form.modelProvider === "auto"}
                    value={form.modelName}
                    onChange={(e) => setForm({ ...form, modelName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white disabled:bg-slate-50"
                  >
                    {form.modelProvider === "auto" ? (
                      <option value="auto">Auto-routed by department & task type</option>
                    ) : (
                      modelsForProvider.map((m) => (
                        <option key={m.id} value={m.id}>{m.label}</option>
                      ))
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B2545] mb-1.5">Authorized Business Knowledge Scopes</label>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_KNOWLEDGE_SCOPES.map((sc) => {
                    const active = form.knowledgeScopes.includes(sc);
                    return (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => toggleItem("knowledgeScopes", sc)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer ${
                          active ? "bg-[#E6F6F9] border-[#0097B2] text-[#0B2545]" : "bg-[#F5F9FB] border-[#E5EDF1] text-[#718096]"
                        }`}
                      >
                        {active ? "✓ " : ""}{sc}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B2545] mb-1.5">Authorized Application Tools</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {toolCatalog.map((tool) => {
                    const checked = form.allowedTools.includes(tool.id);
                    return (
                      <label
                        key={tool.id}
                        className={`p-2.5 rounded-xl border flex items-start gap-2 cursor-pointer ${
                          checked ? "bg-[#E6F6F9]/50 border-[#0097B2]/40" : "bg-[#F5F9FB] border-[#E5EDF1]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem("allowedTools", tool.id)}
                          className="mt-0.5 accent-[#0097B2]"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-[#0B2545] flex items-center gap-1.5 flex-wrap">
                            <span>{tool.name}</span>
                            {tool.approvalRequired && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[9px] font-bold">
                                Approval Gated
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-[#718096]">{tool.desc}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                  <div className="text-[10px] text-[#718096] uppercase font-semibold">Tasks Done</div>
                  <div className="text-xl font-bold text-[#16A36A] mt-0.5">{emp.tasksDone || 0}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                  <div className="text-[10px] text-[#718096] uppercase font-semibold">Tasks Failed</div>
                  <div className="text-xl font-bold text-[#DC5656] mt-0.5">{emp.tasksFailed || 0}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                  <div className="text-[10px] text-[#718096] uppercase font-semibold">Tokens Used</div>
                  <div className="text-xl font-bold text-[#0B2545] mt-0.5">{(emp.totalTokensUsed || 0).toLocaleString()}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                  <div className="text-[10px] text-[#718096] uppercase font-semibold">Avg Latency</div>
                  <div className="text-xl font-bold text-[#0097B2] mt-0.5">{emp.avgLatencyMs || 0} ms</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-[#0B2545]">Recent Tasks Executed by {emp.name}</div>
                {tasks.length === 0 ? (
                  <p className="text-[#718096] p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                    No tasks assigned to this employee yet.
                  </p>
                ) : (
                  tasks.map((t) => (
                    <div key={t.id} className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0B2545]">{t.title}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_BADGE[t.status] || STATUS_BADGE.Pending}`}>
                          {t.status}
                        </span>
                      </div>
                      {t.actualOutput && <p className="text-[11px] text-[#172B3A] line-clamp-3">{t.actualOutput}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-[#E5EDF1] bg-[#F5F9FB] flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#DCE6EB] bg-white text-xs font-semibold text-[#0B2545] cursor-pointer">
            Close
          </button>
          {modalTab === "config" && (
            <button
              type="button"
              disabled={saving}
              onClick={() =>
                onSave({
                  id: form.id,
                  employeeKey: form.employeeKey,
                  name: form.name,
                  designation: form.designation,
                  department: form.department,
                  jobDescription: form.jobDescription,
                  systemInstructions: form.systemInstructions,
                  responsibilities: form.responsibilitiesText.split("\n").map((s) => s.trim()).filter(Boolean),
                  knowledgeScopes: form.knowledgeScopes,
                  allowedTools: form.allowedTools,
                  modelProvider: form.modelProvider,
                  modelName: form.modelName,
                  status: form.status,
                })
              }
              className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Configuration</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function HireEmployeeModal({ departments, toolCatalog, modelCatalog, onClose, onCreate }) {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("Marketing");
  const [jobDescription, setJobDescription] = useState("");
  const [systemInstructions, setSystemInstructions] = useState("");
  const [modelProvider, setModelProvider] = useState("auto");
  const [modelName, setModelName] = useState("auto");
  const [allowedTools, setAllowedTools] = useState(["read_business_profile", "create_internal_task"]);
  const [submitting, setSubmitting] = useState(false);

  const toggleTool = (id) => {
    setAllowedTools((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B2545]/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E5EDF1] shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B2545]">Hire Custom AI Employee</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!name.trim() || !designation.trim()) return;
            setSubmitting(true);
            await onCreate({
              name,
              designation,
              department,
              jobDescription,
              systemInstructions,
              allowedTools,
              modelProvider,
              modelName,
            });
            setSubmitting(false);
          }}
          className="p-5 overflow-y-auto gos-scrollbar space-y-3 text-xs flex-1"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Full Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Riya Malhotra"
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Designation *</label>
              <input
                required
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="e.g. AI E-commerce Merchandiser"
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Model Provider</label>
              <select
                value={modelProvider}
                onChange={(e) => {
                  const p = e.target.value;
                  setModelProvider(p);
                  setModelName(p === "auto" ? "auto" : modelCatalog[p]?.[0]?.id || "auto");
                }}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
              >
                <option value="auto">Automatic Router</option>
                <option value="gemini">Google Gemini</option>
                <option value="openai">OpenAI</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Job Description</label>
            <textarea
              rows={2}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Core role scope and KPIs..."
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">System Instructions</label>
            <textarea
              rows={2}
              value={systemInstructions}
              onChange={(e) => setSystemInstructions(e.target.value)}
              placeholder="Behavior rules and tone..."
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Authorized Tools</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto gos-scrollbar p-1">
              {toolCatalog.map((tool) => (
                <label key={tool.id} className="flex items-center gap-2 p-2 rounded-lg bg-[#F5F9FB] border border-[#E5EDF1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowedTools.includes(tool.id)}
                    onChange={() => toggleTool(tool.id)}
                    className="accent-[#0097B2]"
                  />
                  <span className="text-[11px] font-medium text-[#0B2545] truncate">{tool.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E5EDF1]">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#DCE6EB] bg-white font-semibold">
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Onboard AI Employee</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AiTasksBoardView({
  workforce,
  onCreateTask,
  onExecuteOrUpdateTask,
  onDeleteTask,
  onNavigateTab,
}) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState(null);

  const employees = workforce?.employees || [];
  const tasks = workforce?.tasks || [];

  const filteredTasks = useMemo(() => {
    if (statusFilter === "All") return tasks;
    return tasks.filter((t) => t.status === statusFilter);
  }, [tasks, statusFilter]);

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            Centralized Execution Queue
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <ListChecks className="w-6 h-6 text-[#0097B2]" />
            <span>AI Task Management Board</span>
          </h1>
          <p className="text-sm text-[#718096]">
            Track every delegated AI task across all 7 lifecycle states with full execution logs, tool traces, and outputs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007C93] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Assign New AI Task</span>
        </button>
      </div>

      {/* All 7 Statuses Filter Bar */}
      <div className="flex flex-wrap gap-1.5">
        {ALL_TASK_STATUSES.map((st) => {
          const count = st === "All" ? tasks.length : tasks.filter((t) => t.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                statusFilter === st
                  ? "bg-[#0B2545] text-white"
                  : "bg-white border border-[#E5EDF1] text-[#0B2545] hover:bg-[#E6F6F9]"
              }`}
            >
              <span>{st}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${statusFilter === st ? "bg-white/20" : "bg-[#F5F9FB] text-[#718096]"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="gos-card p-8 text-center space-y-2">
            <div className="text-sm font-bold text-[#0B2545]">No AI tasks matching “{statusFilter}”</div>
            <p className="text-xs text-[#718096]">Assign a direct task above or instruct the Central AI Growth Manager.</p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const expanded = expandedTaskId === task.id;
            const busy = busyTaskId === task.id;
            return (
              <div key={task.id} className="gos-card p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_BADGE[task.status] || STATUS_BADGE.Pending}`}>
                        {task.status}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F5F9FB] border border-[#E5EDF1] text-[10px] font-semibold text-[#0B2545]">
                        Priority: {task.priority || "Medium"}
                      </span>
                      <span className="text-[11px] text-[#718096]">
                        Deadline: {task.deadline || "Today"}
                      </span>
                      {task.approvalRequired && (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-semibold">
                          Human Approval Gated
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-[#0B2545]">{task.title}</h3>
                    <p className="text-xs text-[#718096]">
                      Assigned to <strong className="text-[#0B2545]">{task.employeeName}</strong> ({task.department || "Specialist"})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {(task.status === "Pending" || task.status === "Assigned") && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={async () => {
                          setBusyTaskId(task.id);
                          await onExecuteOrUpdateTask({ id: task.id, action: "execute" });
                          setBusyTaskId(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                        <span>Execute</span>
                      </button>
                    )}

                    {(task.status === "Failed" || task.status === "Cancelled") && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={async () => {
                          setBusyTaskId(task.id);
                          await onExecuteOrUpdateTask({ id: task.id, action: "retry" });
                          setBusyTaskId(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#0B2545] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
                        <span>Retry</span>
                      </button>
                    )}

                    {task.status === "Awaiting Approval" && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab("ai-approvals")}
                        className="px-3 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>Review Approval</span>
                      </button>
                    )}

                    {["Pending", "Assigned", "In Progress"].includes(task.status) && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={async () => {
                          setBusyTaskId(task.id);
                          await onExecuteOrUpdateTask({ id: task.id, status: "Cancelled" });
                          setBusyTaskId(null);
                        }}
                        className="p-1.5 rounded-xl border border-[#E5EDF1] hover:bg-slate-100 text-[#718096] cursor-pointer"
                        title="Cancel Task"
                      >
                        <Ban className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedTaskId(expanded ? null : task.id)}
                      className="px-2.5 py-1.5 rounded-xl border border-[#E5EDF1] hover:bg-[#F5F9FB] text-xs font-semibold text-[#0B2545] flex items-center gap-1 cursor-pointer"
                    >
                      <span>{expanded ? "Hide" : "Output & Logs"}</span>
                      {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1.5 rounded-xl border border-[#E5EDF1] hover:bg-[#FCEEEE] text-[#DC5656] cursor-pointer"
                      title="Delete Task"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="pt-3 border-t border-[#E5EDF1] grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2">
                      <div>
                        <div className="text-[10px] font-bold uppercase text-[#718096]">Brief & Expected Output</div>
                        <p className="text-[#172B3A] mt-0.5">{task.description}</p>
                        {task.expectedOutput && (
                          <div className="text-[11px] text-[#0097B2] mt-1 font-medium">
                            Target Deliverable: {task.expectedOutput}
                          </div>
                        )}
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-1">
                        <div className="text-[10px] font-bold uppercase text-[#0097B2]">Actual Output</div>
                        <div className="text-xs text-[#0B2545] whitespace-pre-wrap leading-relaxed">
                          {task.actualOutput || "No output recorded yet."}
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0B2545] text-slate-100 space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#00C4E0]">
                        Execution Audit Logs ({(task.executionLogs || []).length})
                      </div>
                      <div className="space-y-1.5 max-h-56 overflow-y-auto gos-scrollbar font-mono text-[11px]">
                        {(task.executionLogs || []).map((log, i) => (
                          <div key={i} className="border-b border-white/10 pb-1">
                            <span className="text-slate-400 mr-2">
                              {log.at ? new Date(log.at).toLocaleTimeString() : ""}
                            </span>
                            <span>{log.event}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {isCreateOpen && (
        <CreateTaskModal
          employees={employees}
          onClose={() => setIsCreateOpen(false)}
          onCreate={async (payload) => {
            await onCreateTask(payload);
            setIsCreateOpen(false);
          }}
        />
      )}
    </div>
  );
}

function CreateTaskModal({ employees, defaultEmployeeKey, onClose, onCreate }) {
  const [employeeKey, setEmployeeKey] = useState(defaultEmployeeKey || employees[0]?.employeeKey || "mgr_growth");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("High");
  const [deadline, setDeadline] = useState("Today");
  const [expectedOutput, setExpectedOutput] = useState("Actionable strategic brief");
  const [runNow, setRunNow] = useState(true);
  const [approvalRequired, setApprovalRequired] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B2545]/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E5EDF1] shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B2545]">Assign AI Employee Task</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!title.trim()) return;
            setSubmitting(true);
            await onCreate({
              employeeKey,
              title,
              description,
              priority,
              deadline,
              expectedOutput,
              runNow,
              approvalRequired,
            });
            setSubmitting(false);
          }}
          className="p-5 space-y-3 text-xs"
        >
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Assign to AI Employee</label>
            <select
              value={employeeKey}
              onChange={(e) => setEmployeeKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
            >
              {employees.map((e) => (
                <option key={e.employeeKey || e.agentKey} value={e.employeeKey || e.agentKey}>
                  {e.name} — {e.designation} ({e.department})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Task Title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Audit top 5 SEO landing opportunities"
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Task Instructions / Brief</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide context, constraints, or target audience..."
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB] bg-white"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Deadline</label>
              <input
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Expected Output</label>
            <input
              value={expectedOutput}
              onChange={(e) => setExpectedOutput(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#DCE6EB]"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={runNow} onChange={(e) => setRunNow(e.target.checked)} className="accent-[#0097B2]" />
              <span className="font-semibold text-[#0B2545]">Execute immediately using active AI provider</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={approvalRequired}
                onChange={(e) => setApprovalRequired(e.target.checked)}
                className="accent-[#0097B2]"
              />
              <span className="text-[#718096]">Hold completed deliverable in Human Approval Queue</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E5EDF1]">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#DCE6EB] font-semibold">
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{runNow ? "Create & Run Task" : "Queue Task"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
