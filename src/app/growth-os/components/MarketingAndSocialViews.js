"use client";

import React, { useState } from "react";
import {
  Wand2,
  CalendarClock,
  Megaphone,
  Sparkles,
  Copy,
  Check,
  Plus,
  Send,
  Trash2,
  Loader2,
  X,
} from "lucide-react";
import { formatINR } from "../lib/osData";
import SectionAiBar from "./SectionAiBar";

export function AiMarketingStudioView({ business, marketingAgent, onRunAgent, onSavePostToDb, showToast }) {
  const [contentType, setContentType] = useState("Google Business Post");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Premium & Conversational");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [copied, setCopied] = useState(false);

  const bizName = business?.name || "Your Business";

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim() || generating) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/growth-os/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: contentType === "Google Business Post" ? "create_post" : "copilot_chat",
          topic,
          offerType: tone,
          message: `Create a high-converting ${contentType} in a ${tone} tone for ${bizName} (${business?.city || ""}) about: "${topic}". Make it ready to publish cleanly.`,
          business: bizName,
        }),
      });
      const data = await res.json();
      if (res.ok && (data.result || data.reply || data.content)) {
        const text = data.title ? `${data.title}\n\n${data.content}` : (data.reply || data.result);
        setOutput(text);
        if (showToast) showToast("Generated with live Gemini AI!");
      } else {
        if (showToast) showToast(data.error || "Failed to generate content.");
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveToCalendar = async () => {
    if (!output.trim() || savingPost) return;
    setSavingPost(true);
    try {
      await onSavePostToDb({
        title: `${contentType}: ${topic.slice(0, 50) || "Marketing Update"}`,
        content: output.trim(),
        platform: contentType,
        status: "Scheduled",
      });
    } finally {
      setSavingPost(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Growth Tools</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Wand2 className="w-6 h-6 text-[#0097B2]" />
          <span>AI Marketing Studio</span>
        </h1>
        <p className="text-sm text-[#718096]">Draft campaign-ready content with live Gemini AI and save directly to your Social Media Calendar.</p>
      </div>

      <SectionAiBar agent={marketingAgent} onRunAgent={onRunAgent} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleGenerate} className="gos-card p-5 lg:col-span-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Content Format</label>
            <select value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white">
              <option>Google Business Post</option>
              <option>Instagram Reel Script</option>
              <option>Meta Lead Ad Copy (3 Variants)</option>
              <option>WhatsApp Promo Broadcast</option>
              <option>Monthly Content Calendar</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Offer, Service or Campaign Topic *</label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Free 15-min website conversion audit this month for Udaipur SMEs"
              className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]"
              required
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Brand Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white">
              <option>Premium & Conversational</option>
              <option>Direct & ROI-Focused</option>
              <option>Warm & Local Hospitality</option>
            </select>
          </div>
          <button type="submit" disabled={generating} className="w-full py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{generating ? "Generating via Gemini..." : "Generate Copy"}</span>
          </button>
        </form>

        <div className="gos-card p-5 lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-bold text-[#0B2545]">Generated Copy</h2>
            {output && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(output);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-[#E5EDF1] text-[11px] font-semibold text-[#0B2545] flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#16A36A]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
                <button
                  type="button"
                  disabled={savingPost}
                  onClick={handleSaveToCalendar}
                  className="px-3 py-1.5 rounded-lg bg-[#E6F6F9] text-[#0097B2] text-[11px] font-semibold cursor-pointer"
                >
                  {savingPost ? "Saving..." : "Save to Social Calendar →"}
                </button>
              </div>
            )}
          </div>
          <pre className="flex-1 min-h-[220px] p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs text-[#172B3A] whitespace-pre-wrap font-sans leading-relaxed">
            {output || "Enter your topic on the left and click Generate Copy to invoke live Gemini AI."}
          </pre>
        </div>
      </div>
    </div>
  );
}

export function SocialMediaView({ posts = [], marketingAgent, onRunAgent, onUpdatePostStatus, onDeletePost, onSavePostToDb }) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("Google Business Post");
  const [content, setContent] = useState("");

  const order = ["Scheduled", "Ready", "Published"];
  const cycleStatus = (p) => {
    const cur = p.status || "Scheduled";
    const next = order[(order.indexOf(cur) + 1) % order.length];
    onUpdatePostStatus(p.id, next);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    await onSavePostToDb({ title: title.trim() || platform, platform, content: content.trim(), status: "Scheduled" });
    setIsAddOpen(false);
    setTitle("");
    setContent("");
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Growth Tools</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-[#0097B2]" />
            <span>Social Media & Google Posts Calendar</span>
          </h1>
          <p className="text-sm text-[#718096]">Persisted posts across Google Business Profile, Instagram Reels, and WhatsApp broadcasts.</p>
        </div>
        <button type="button" onClick={() => setIsAddOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer">
          <Plus className="w-3.5 h-3.5" /> Add Post
        </button>
      </div>

      <SectionAiBar agent={marketingAgent} onRunAgent={onRunAgent} />

      {posts.length === 0 ? (
        <div className="gos-card p-8 text-center text-xs text-[#718096]">
          No scheduled posts in database yet. Generate copy in AI Marketing Studio or click Add Post above.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {posts.map((p) => (
            <div key={p.id} className="gos-card gos-card-hover p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] font-semibold">{p.platform || "Google Post"}</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-full font-semibold ${p.status === "Published" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#0B2545]"}`}>
                      {p.status}
                    </span>
                    <button type="button" onClick={() => onDeletePost(p.id)} className="text-[#718096] hover:text-[#DC5656] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-[#0B2545]">{p.title}</h3>
                <p className="text-xs text-[#718096] line-clamp-4 whitespace-pre-line">{p.content}</p>
              </div>
              <button
                type="button"
                onClick={() => cycleStatus(p)}
                className="w-full py-2 rounded-xl border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] hover:border-[#0097B2] hover:text-[#0097B2] cursor-pointer"
              >
                Advance Workflow Status →
              </button>
            </div>
          ))}
        </div>
      )}

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Create Scheduled Post</h3>
              <button type="button" onClick={() => setIsAddOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Platform</label>
                <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                  <option>Google Business Post</option>
                  <option>Instagram Reel</option>
                  <option>Meta Carousel</option>
                  <option>WhatsApp Broadcast</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Post Copy</label>
                <textarea rows={4} value={content} onChange={(e) => setContent(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdvertisingView({
  campaigns = [],
  marketingAgent,
  onRunAgent,
  onCreateCampaign,
  onToggleCampaign,
  onDeleteCampaign,
  currency = "INR",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [channel, setChannel] = useState("Meta Ads");
  const [spend, setSpend] = useState("15000");
  const [leadsCount, setLeadsCount] = useState("30");
  const [revenue, setRevenue] = useState("75000");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await onCreateCampaign({
      name: name.trim(),
      channel,
      spend: Number(spend) || 0,
      leads: Number(leadsCount) || 0,
      revenue: Number(revenue) || 0,
    });
    setIsOpen(false);
    setName("");
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Paid Acquisition</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-[#0097B2]" />
            <span>Advertising & Campaigns Manager</span>
          </h1>
          <p className="text-sm text-[#718096]">Persisted ad campaigns with server-calculated CPL & ROAS.</p>
        </div>
        <button type="button" onClick={() => setIsOpen(true)} className="px-4 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          <span>Add Campaign</span>
        </button>
      </div>

      <SectionAiBar agent={marketingAgent} onRunAgent={onRunAgent} />

      <div className="gos-card overflow-x-auto">
        {campaigns.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#718096]">
            No campaigns recorded yet. Click Add Campaign above to track live Meta / Google Ads performance.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F9FB] border-b border-[#E5EDF1] text-[11px] uppercase text-[#718096]">
              <tr>
                <th className="py-3 px-4">Campaign Name</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Spend</th>
                <th className="py-3 px-4">Leads</th>
                <th className="py-3 px-4">CPL</th>
                <th className="py-3 px-4">ROAS</th>
                <th className="py-3 px-4 text-right">Status & Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EDF1]">
              {campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-[#F5F9FB]/60">
                  <td className="py-3 px-4 font-semibold text-[#0B2545]">{c.name}</td>
                  <td className="py-3 px-4 text-[#172B3A]">{c.channel}</td>
                  <td className="py-3 px-4 font-medium text-[#0B2545]">{formatINR(c.spend, currency)}</td>
                  <td className="py-3 px-4 font-semibold text-[#0B2545]">{c.leads}</td>
                  <td className="py-3 px-4 text-[#718096]">{formatINR(c.cpl, currency)}</td>
                  <td className="py-3 px-4 font-bold text-[#16A36A]">{c.roas}</td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => onToggleCampaign(c.id, c.status === "Active" ? "Paused" : "Active")}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                        c.status === "Active" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#F5F9FB] text-[#718096]"
                      }`}
                    >
                      {c.status}
                    </button>
                    <button type="button" onClick={() => onDeleteCampaign(c.id)} className="text-[#718096] hover:text-[#DC5656] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Log Ad Campaign</h3>
              <button type="button" onClick={() => setIsOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Campaign Name *</label>
                <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Channel</label>
                  <select value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                    <option>Meta Ads</option>
                    <option>Google Ads</option>
                    <option>Instagram Ads</option>
                    <option>LinkedIn Ads</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Ad Spend (₹)</label>
                  <input type="number" value={spend} onChange={(e) => setSpend(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Leads Generated</label>
                  <input type="number" value={leadsCount} onChange={(e) => setLeadsCount(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Attributed Revenue (₹)</label>
                  <input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Campaign</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function AiAdvisorFullView({ business, auditScore }) {
  const [messages, setMessages] = useState([
    {
      id: "m1",
      sender: "ai",
      text: `Hello! I am your live Gemini-powered AI Growth Advisor for ${business?.name || "your business"} (${business?.city || ""}). Ask about conversion optimization, Maps 3-Pack strategy, ads, or lead pipeline priorities.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMsg = async (text) => {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { id: "u-" + Date.now(), sender: "user", text: q }]);
    if (!text) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/growth-os/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "copilot_chat",
          message: q,
          business: business?.name,
          category: business?.category,
          city: business?.city,
          score: auditScore,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { id: "a-" + Date.now(), sender: "ai", text: data.reply || data.error || "Unable to respond right now." },
      ]);
    } catch (e) {
      setMessages((prev) => [...prev, { id: "a-" + Date.now(), sender: "ai", text: "Network error reaching AI backend." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate max-w-4xl">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Live Gemini AI</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-[#0097B2]" />
          <span>AI Growth Advisor</span>
        </h1>
        <p className="text-sm text-[#718096]">Full-page interactive strategy copilot backed by live `/api/growth-os/ai` + Gemini 2.5 Flash.</p>
      </div>

      <div className="gos-card p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            "Why is our Growth Score at its current level and how do we lift it?",
            "Give us a 14-day plan to rank higher in Google Maps 3-Pack",
            "How should we qualify inbound leads faster via WhatsApp?",
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMsg(q)}
              className="px-3 py-1.5 rounded-xl bg-[#E6F6F9] text-[#0097B2] text-xs font-medium hover:bg-[#0097B2] hover:text-white transition cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] gos-scrollbar">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                m.sender === "user"
                  ? "bg-[#0B2545] text-white ml-12 rounded-tr-sm"
                  : "bg-white border border-[#E5EDF1] text-[#172B3A] mr-12 rounded-tl-sm"
              }`}
            >
              {m.text}
            </div>
          ))}
          {loading && <div className="text-xs text-[#718096]">Gemini AI analyzing your business...</div>}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); sendMsg(); }} className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about leads, ads, SEO, or growth strategy..."
            className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
          />
          <button type="submit" disabled={loading} className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
            <Send className="w-3.5 h-3.5" />
            <span>Ask AI</span>
          </button>
        </form>
      </div>
    </div>
  );
}
