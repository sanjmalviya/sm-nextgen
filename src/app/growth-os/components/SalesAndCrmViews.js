"use client";

import React, { useState } from "react";
import {
  Kanban,
  Users,
  UserPlus,
  Upload,
  Download,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
  X,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import { formatINR } from "../lib/osData";
import SectionAiBar from "./SectionAiBar";

const STAGES = ["New Lead", "Contacted", "Qualified", "Proposal Sent", "Won"];

export function CrmPipelineView({
  leads = [],
  salesAgent,
  onRunAgent,
  onAdvanceLead,
  onAddLead,
  onGenerateLeadFollowUp,
  currency = "INR",
}) {
  const [aiDraftModal, setAiDraftModal] = useState(null);
  const [draftLoading, setDraftLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("+91 ");
  const [leadSource, setLeadSource] = useState("Google Maps");
  const [leadVal, setLeadVal] = useState("25000");
  const [leadNote, setLeadNote] = useState("");

  const handleDraft = async (lead) => {
    setDraftLoading(true);
    setAiDraftModal({ lead, text: "Generating personalized AI follow-up..." });
    const text = await onGenerateLeadFollowUp(lead.id);
    setAiDraftModal({ lead, text: text || "Could not draft follow-up." });
    setDraftLoading(false);
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Sales & Customers</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Kanban className="w-6 h-6 text-[#0097B2]" />
            <span>CRM Revenue Pipeline ({leads.length} Deals)</span>
          </h1>
          <p className="text-sm text-[#718096]">Database-persisted deal board with 1-click AI WhatsApp follow-up drafts.</p>
        </div>
        <button type="button" onClick={() => setIsAddOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
          <UserPlus className="w-4 h-4" />
          <span>Add Deal</span>
        </button>
      </div>

      <SectionAiBar agent={salesAgent} onRunAgent={onRunAgent} />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3.5 items-start">
        {STAGES.map((stage, sIdx) => {
          const items = leads.filter((l) => l.stage === stage);
          const sum = items.reduce((s, l) => s + (Number(l.value) || 0), 0);
          return (
            <div key={stage} className="gos-card p-3.5 space-y-3 bg-[#F5F9FB]/60">
              <div className="flex items-center justify-between pb-2 border-b border-[#E5EDF1]">
                <div>
                  <div className="text-xs font-bold text-[#0B2545]">{stage}</div>
                  <div className="text-[10px] text-[#718096]">{formatINR(sum, currency)}</div>
                </div>
                <span className="w-5 h-5 rounded-full bg-white border border-[#E5EDF1] text-[10px] font-bold text-[#0097B2] flex items-center justify-center">
                  {items.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {items.map((l) => (
                  <div key={l.id} className="bg-white border border-[#E5EDF1] rounded-xl p-3 space-y-2 shadow-2xs">
                    <div className="text-xs font-bold text-[#0B2545]">{l.name}</div>
                    <div className="text-[11px] text-[#718096]">{l.note || l.phone}</div>
                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <span className="px-2 py-0.5 rounded bg-[#E6F6F9] text-[#0097B2] font-semibold">{l.source}</span>
                      <span className="font-bold text-[#0B2545]">{formatINR(l.value, currency)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDraft(l)}
                      className="w-full py-1 rounded-lg bg-[#E6F6F9] text-[#0097B2] text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" /> AI Follow-Up Draft
                    </button>
                    {sIdx < STAGES.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => onAdvanceLead(l.id, STAGES[sIdx + 1])}
                        className="w-full py-1.5 rounded-lg bg-[#F5F9FB] border border-[#E5EDF1] text-[11px] font-semibold text-[#0B2545] hover:border-[#0097B2] hover:text-[#0097B2] cursor-pointer"
                      >
                        Move to {STAGES[sIdx + 1]} →
                      </button>
                    ) : (
                      <div className="text-[11px] font-semibold text-[#16A36A] text-center py-1 bg-[#E9F8F1] rounded-lg">
                        Deal Won ✓
                      </div>
                    )}
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="text-[11px] text-[#718096] text-center py-4 border border-dashed border-[#E5EDF1] rounded-xl">
                    Empty stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Add New CRM Deal</h3>
              <button type="button" onClick={() => setIsAddOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!leadName.trim()) return;
                await onAddLead({ name: leadName.trim(), phone: leadPhone.trim(), source: leadSource, stage: "New Lead", value: Number(leadVal) || 0, note: leadNote.trim() });
                setIsAddOpen(false);
                setLeadName("");
                setLeadNote("");
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Lead Name *</label>
                <input value={leadName} onChange={(e) => setLeadName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Phone / WhatsApp</label>
                  <input value={leadPhone} onChange={(e) => setLeadPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Est. Value (₹)</label>
                  <input type="number" value={leadVal} onChange={(e) => setLeadVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Source</label>
                <select value={leadSource} onChange={(e) => setLeadSource(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                  <option>Google Maps</option>
                  <option>WhatsApp AI</option>
                  <option>Meta Ads</option>
                  <option>Website Form</option>
                  <option>Referral</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Notes</label>
                <input value={leadNote} onChange={(e) => setLeadNote(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {aiDraftModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Kabir AI Draft for {aiDraftModal.lead.name}</h3>
              <button type="button" onClick={() => setAiDraftModal(null)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs text-[#172B3A] whitespace-pre-wrap">
              {draftLoading ? "Drafting personalized follow-up..." : aiDraftModal.text}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(aiDraftModal.text);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied!" : "Copy Message"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function LeadsAndContactsView({
  isContacts = false,
  leads = [],
  salesAgent,
  onRunAgent,
  onAddLead,
  onImportLeadsCsv,
  onAdvanceLead,
  onDeleteLead,
  currency = "INR",
  showToast,
}) {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("+91 ");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSource, setLeadSource] = useState("Google Maps");
  const [leadStage, setLeadStage] = useState("New Lead");
  const [leadVal, setLeadVal] = useState("25000");
  const [leadNote, setLeadNote] = useState("");
  const [csvText, setCsvText] = useState("Rohan Verma,+91 98290 12345,rohan@example.in,Google Maps,New Lead,28000,Enquired about pricing");

  const filtered = leads.filter((l) => {
    const matchStage = stageFilter === "All" || l.stage === stageFilter;
    const q = search.toLowerCase();
    const matchQ =
      !q ||
      (l.name || "").toLowerCase().includes(q) ||
      (l.source || "").toLowerCase().includes(q) ||
      (l.note || "").toLowerCase().includes(q);
    return matchStage && matchQ;
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!leadName.trim()) return;
    await onAddLead({
      name: leadName.trim(),
      phone: leadPhone.trim(),
      email: leadEmail.trim(),
      source: leadSource,
      stage: leadStage,
      value: Number(leadVal) || 0,
      note: leadNote.trim(),
    });
    setIsAddOpen(false);
    setLeadName("");
    setLeadEmail("");
    setLeadNote("");
  };

  const handleImportCsv = async (e) => {
    e.preventDefault();
    const lines = csvText.split(/\r?\n/).map((r) => r.trim()).filter(Boolean);
    const parsed = lines.map((line, i) => {
      const [name, phone, email, source, stage, value, note] = line.split(",").map((s) => s?.trim());
      return {
        name: name || `Lead ${i + 1}`,
        phone: phone || "",
        email: email || "",
        source: source || "CSV Import",
        stage: STAGES.includes(stage) ? stage : "New Lead",
        value: Number(value) || 0,
        note: note || "CSV imported",
      };
    });
    await onImportLeadsCsv(parsed);
    setIsImportOpen(false);
  };

  const handleExportCsv = () => {
    const headers = ["Name", "Phone", "Email", "Source", "Stage", "Value", "Note"];
    const rows = leads.map((l) => [l.name, l.phone, l.email, l.source, l.stage, l.value, l.note]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "growth-os-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
    if (showToast) showToast("Exported leads to CSV!");
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Sales & Customers</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#0097B2]" />
            <span>{isContacts ? "Customer Contacts Directory" : "Lead Management"}</span>
          </h1>
          <p className="text-sm text-[#718096]">Full database CRUD with CSV import/export and stage tracking.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setIsImportOpen(true)} className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-[#0097B2]" /> Import CSV
          </button>
          <button type="button" onClick={handleExportCsv} className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] flex items-center gap-1.5 cursor-pointer">
            <Download className="w-3.5 h-3.5 text-[#0097B2]" /> Export CSV
          </button>
          <button type="button" onClick={() => setIsAddOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
            <UserPlus className="w-4 h-4" /> Add {isContacts ? "Contact" : "Lead"}
          </button>
        </div>
      </div>

      <SectionAiBar agent={salesAgent} onRunAgent={onRunAgent} />

      <div className="gos-card p-4 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, source, or note..."
            className="sm:w-72 px-3.5 py-2 text-xs rounded-xl border border-[#E5EDF1] bg-[#F5F9FB]/60 focus:outline-none focus:border-[#0097B2]"
          />
          <div className="flex flex-wrap gap-1.5">
            {["All", ...STAGES].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                  stageFilter === st ? "bg-[#0B2545] text-white" : "bg-[#F5F9FB] text-[#718096]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#718096]">
              No matching leads saved yet. Click <strong>Add Lead</strong> or import via CSV.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="text-[11px] uppercase text-[#718096] border-b border-[#E5EDF1] bg-[#F5F9FB]/70">
                <tr>
                  <th className="py-2.5 px-3">Name & Contact</th>
                  <th className="py-2.5 px-3">Source</th>
                  <th className="py-2.5 px-3">Stage</th>
                  <th className="py-2.5 px-3">Est. Value</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EDF1]">
                {filtered.map((l) => {
                  const sIdx = STAGES.indexOf(l.stage);
                  const nextStage = sIdx >= 0 && sIdx < STAGES.length - 1 ? STAGES[sIdx + 1] : null;
                  return (
                    <tr key={l.id} className="hover:bg-[#F5F9FB]/40">
                      <td className="py-3 px-3">
                        <div className="font-semibold text-[#0B2545]">{l.name}</div>
                        <div className="text-[11px] text-[#718096]">{[l.phone, l.email].filter(Boolean).join(" · ") || "No contact details"}</div>
                      </td>
                      <td className="py-3 px-3">{l.source}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${l.stage === "Won" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#E6F6F9] text-[#0097B2]"}`}>
                          {l.stage}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#0B2545]">{formatINR(l.value, currency)}</td>
                      <td className="py-3 px-3 text-right space-x-2">
                        {nextStage && (
                          <button type="button" onClick={() => onAdvanceLead(l.id, nextStage)} className="px-2.5 py-1 rounded-lg border border-[#E5EDF1] text-[11px] font-medium text-[#0B2545] hover:border-[#0097B2] cursor-pointer">
                            Move to {nextStage}
                          </button>
                        )}
                        <button type="button" onClick={() => onDeleteLead(l.id)} className="p-1.5 text-[#718096] hover:text-[#DC5656] cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Add New Lead</h3>
              <button type="button" onClick={() => setIsAddOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Full Name *</label>
                <input value={leadName} onChange={(e) => setLeadName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Phone</label>
                  <input value={leadPhone} onChange={(e) => setLeadPhone(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Email</label>
                  <input type="email" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Source</label>
                  <select value={leadSource} onChange={(e) => setLeadSource(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                    <option>Google Maps</option>
                    <option>WhatsApp AI</option>
                    <option>Meta Ads</option>
                    <option>Website Form</option>
                    <option>Referral</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Stage</label>
                  <select value={leadStage} onChange={(e) => setLeadStage(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                    {STAGES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Estimated Value (₹)</label>
                <input type="number" value={leadVal} onChange={(e) => setLeadVal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Notes</label>
                <input value={leadNote} onChange={(e) => setLeadNote(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isImportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Bulk Import Leads (CSV)</h3>
              <button type="button" onClick={() => setIsImportOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleImportCsv} className="space-y-3 text-xs">
              <p className="text-[#718096]">Format: `Name,Phone,Email,Source,Stage,Value,Note`</p>
              <textarea rows={4} value={csvText} onChange={(e) => setCsvText(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] font-mono text-[11px]" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsImportOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Import to Database</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function WhatsAppAutomationView({
  business,
  flows = [],
  salesAgent,
  onRunAgent,
  onToggleFlow,
  onSendWhatsAppTest,
}) {
  const [customerMsg, setCustomerMsg] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [logToCrm, setLogToCrm] = useState(true);
  const [sending, setSending] = useState(false);
  const [chatLog, setChatLog] = useState([
    { sender: "Growth OS WhatsApp AI", text: `WhatsApp AI Receptionist ready for ${business?.name || "your business"}. Send any realistic customer message below to test live Gemini responses.`, ai: true },
  ]);

  const activeCount = flows.filter((f) => f.active).length;

  const handleSend = async (e) => {
    e.preventDefault();
    const msg = customerMsg.trim();
    if (!msg || sending) return;
    setChatLog((prev) => [...prev, { sender: customerName.trim() || "Customer", text: msg }]);
    setCustomerMsg("");
    setSending(true);
    try {
      const res = await onSendWhatsAppTest({ customerMessage: msg, customerName: customerName.trim() || undefined, logToCrm });
      if (res?.aiReply) {
        setChatLog((prev) => [...prev, { sender: "Growth OS AI (Gemini)", text: res.aiReply, ai: true }]);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Sales & Customers</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-[#0097B2]" />
          <span>WhatsApp AI Automation & Live Simulator</span>
        </h1>
        <p className="text-sm text-[#718096]">{activeCount} of {flows.length} automated rules active in database.</p>
      </div>

      <SectionAiBar agent={salesAgent} onRunAgent={onRunAgent} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-3">
          {flows.map((f) => (
            <div key={f.id} className="gos-card p-4 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-[#0B2545]">{f.name}</h3>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${f.active ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#718096]"}`}>
                    {f.active ? "Active" : "Paused"}
                  </span>
                </div>
                <p className="text-xs text-[#718096]">{f.desc}</p>
                <div className="text-[11px] text-[#0B2545] font-medium pt-0.5">{f.triggerCount || 0} AI responses triggered</div>
              </div>
              <button
                type="button"
                onClick={() => onToggleFlow(f.id, !f.active)}
                className={`gos-toggle-switch ${f.active ? "on" : ""}`}
                aria-label={`Toggle ${f.name}`}
              />
            </div>
          ))}
        </div>

        <div className="gos-card p-5 lg:col-span-6 flex flex-col justify-between bg-[#F5F9FB]/55 space-y-3">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E5EDF1]">
            <div className="w-9 h-9 rounded-full bg-[#E9F8F1] text-[#16A36A] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#0B2545]">{business?.name} WhatsApp AI Test Bench</div>
              <div className="text-[11px] text-[#16A36A]">Powered by live Gemini AI + optional CRM auto-logging</div>
            </div>
          </div>

          <div className="space-y-2.5 text-xs max-h-[260px] overflow-y-auto gos-scrollbar py-2">
            {chatLog.map((m, idx) => (
              <div
                key={idx}
                className={`border rounded-2xl p-3 max-w-[88%] ${
                  m.ai ? "bg-[#E6F6F9] border-[#0097B2]/20 rounded-tr-sm ml-auto" : "bg-white border-[#E5EDF1] rounded-tl-sm"
                }`}
              >
                <div className="font-semibold text-[#0B2545] mb-0.5">{m.sender}</div>
                {m.text}
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="space-y-2 pt-2 border-t border-[#E5EDF1] text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <input
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Customer name (optional)"
                className="px-3 py-1.5 rounded-xl border border-[#E5EDF1] bg-white w-44"
              />
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-[#0B2545] cursor-pointer">
                <input type="checkbox" checked={logToCrm} onChange={(e) => setLogToCrm(e.target.checked)} className="accent-[#0097B2]" />
                <span>Log test enquiry as real CRM Lead</span>
              </label>
            </div>
            <div className="flex gap-2">
              <input
                value={customerMsg}
                onChange={(e) => setCustomerMsg(e.target.value)}
                placeholder="Type an incoming customer WhatsApp enquiry..."
                className="flex-1 px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white"
                required
              />
              <button type="submit" disabled={sending} className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold flex items-center gap-1 cursor-pointer">
                {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Send</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
