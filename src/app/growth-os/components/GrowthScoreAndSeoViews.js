"use client";

import React, { useState } from "react";
import {
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Search,
  Radar,
  Globe,
  Building2,
  Plus,
  Sparkles,
  Trash2,
  Loader2,
} from "lucide-react";
import SectionAiBar from "./SectionAiBar";

export function MyBusinessView({ business, seoAgent, onRunAgent, onSaveBusiness, showToast }) {
  const [name, setName] = useState(business?.name || "");
  const [category, setCategory] = useState(business?.category || "");
  const [city, setCity] = useState(business?.city || "");
  const [address, setAddress] = useState(business?.address || "");
  const [phone, setPhone] = useState(business?.phone || "");
  const [website, setWebsite] = useState(business?.website || "");
  const [primaryGoal, setPrimaryGoal] = useState(business?.primaryGoal || "");
  const [servicesStr, setServicesStr] = useState(
    Array.isArray(business?.services) ? business.services.join(", ") : ""
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveBusiness({
        id: business?.id,
        name,
        category,
        city,
        address,
        phone,
        website,
        primaryGoal,
        services: servicesStr.split(",").map((s) => s.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate max-w-4xl">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Overview</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Building2 className="w-6 h-6 text-[#0097B2]" />
          <span>My Business Profile</span>
        </h1>
        <p className="text-sm text-[#718096]">Saved permanently to your database and used to ground every AI Employee & Audit.</p>
      </div>

      <SectionAiBar agent={seoAgent} onRunAgent={onRunAgent} />

      <form onSubmit={handleSave} className="gos-card p-6 space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Business Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Primary Category</label>
            <input value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">City / Region</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} required className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Contact Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Website URL</label>
            <input value={website} onChange={(e) => setWebsite(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" placeholder="https://..." />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Address / Area</label>
            <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
          </div>
        </div>
        <div>
          <label className="block font-semibold text-[#0B2545] mb-1">Core Services (Comma-separated)</label>
          <input value={servicesStr} onChange={(e) => setServicesStr(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
        </div>
        <div>
          <label className="block font-semibold text-[#0B2545] mb-1">Primary Growth Goal</label>
          <input value={primaryGoal} onChange={(e) => setPrimaryGoal(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
        </div>
        <div className="pt-2 flex justify-end">
          <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center gap-1.5 cursor-pointer">
            {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Save Business Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function GrowthScoreView({
  business,
  auditScore,
  auditCategories = [],
  auditFactors = [],
  seoAgent,
  onRunAgent,
  onRunLiveAudit,
  onOpenConnectGoogle,
  onNavigateTab,
}) {
  const [isAuditing, setIsAuditing] = useState(false);

  const pillars = auditCategories.map((c) => {
    const maxVal = Number(c.maxScore ?? c.max ?? 25) || 25;
    const rawScore = Number(c.score ?? 0);
    return {
      name: c.name || c.label || "Signal",
      score: Math.round((rawScore / maxVal) * 100),
      raw: `${rawScore}/${maxVal}`,
      status: c.status,
    };
  });

  const displayScore = auditScore || 0;
  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(100, Math.max(0, displayScore)) / 100);

  const handleRun = async () => {
    setIsAuditing(true);
    try {
      await onRunLiveAudit();
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Deterministic Live Engine</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Gauge className="w-6 h-6 text-[#0097B2]" />
            <span>SM NextGen Growth Score Audit</span>
          </h1>
          <p className="text-sm text-[#718096]">Server-calculated diagnostic score based on real profile completeness, reviews, posts, and local SEO signals.</p>
        </div>

        <div className="flex gap-2">
          {!business?.googleConnected && onOpenConnectGoogle && (
            <button type="button" onClick={onOpenConnectGoogle} className="px-4 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold cursor-pointer">
              Connect Google Maps
            </button>
          )}
          <button
            type="button"
            disabled={isAuditing}
            onClick={handleRun}
            className="px-4 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {isAuditing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{isAuditing ? "Running Server Audit..." : "Re-Run Live Audit"}</span>
          </button>
        </div>
      </div>

      <SectionAiBar agent={seoAgent} onRunAgent={onRunAgent} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="gos-card p-6 lg:col-span-4 flex flex-col items-center justify-center text-center space-y-3">
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 140 140" className="w-36 h-36 -rotate-90">
              <circle cx="70" cy="70" r={r} fill="none" stroke="#E5EDF1" strokeWidth="12" />
              <circle cx="70" cy="70" r={r} fill="none" stroke="#0097B2" strokeWidth="12" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-heading font-bold text-[#0B2545]">{displayScore}</span>
              <span className="text-[11px] font-medium text-[#718096]">out of 100</span>
            </div>
          </div>
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#E9F8F1] text-[#16A36A] text-xs font-semibold">
              {displayScore >= 85 ? "Excellent Standing" : displayScore >= 65 ? "Growth Ready" : "Needs Setup"}
            </span>
            <p className="text-xs text-[#718096] mt-2">Calculated live via `/api/growth-os/audit`.</p>
          </div>
        </div>

        <div className="gos-card p-6 lg:col-span-8 space-y-4">
          <h2 className="text-base font-bold text-[#0B2545]">{pillars.length}-Pillar Diagnostic Breakdown</h2>
          <div className="space-y-3">
            {pillars.map((p) => (
              <div key={p.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0B2545]">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#718096]">{p.raw}</span>
                    <span className={`font-bold ${p.score >= 80 ? "text-[#16A36A]" : "text-[#0097B2]"}`}>{p.score}%</span>
                  </div>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#F5F9FB] overflow-hidden">
                  <div className={`h-full rounded-full ${p.score >= 80 ? "bg-[#0097B2]" : "bg-[#E9A23B]"}`} style={{ width: `${Math.min(100, p.score)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Deterministic Server Factors */}
      {auditFactors.length > 0 && (
        <div className="gos-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0B2545]">Verified Factor Inspection ({auditFactors.length} Checks)</h2>
            <button type="button" onClick={() => onNavigateTab("my-business")} className="text-xs font-semibold text-[#0097B2] hover:underline cursor-pointer">
              Edit Profile Details →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {auditFactors.map((f) => (
              <div key={f.id} className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#0B2545]">{f.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${f.status === "PASS" ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#FEF6E8] text-[#B47010]"}`}>
                    {f.earned}/{f.points} pts · {f.status}
                  </span>
                </div>
                <div className="text-[11px] text-[#718096]"><strong>Observed:</strong> {f.observed}</div>
                {f.fixAction && (
                  <div className="text-[11px] text-[#0097B2] font-medium">Fix: {f.fixAction}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SeoLocalView({ keywords = [], seoAgent, onRunAgent, onAddKeyword, onDeleteKeyword }) {
  const [kwInput, setKwInput] = useState("");
  const [adding, setAdding] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!kwInput.trim() || adding) return;
    setAdding(true);
    try {
      await onAddKeyword(kwInput.trim());
      setKwInput("");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Growth Tools</span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            <Search className="w-6 h-6 text-[#0097B2]" />
            <span>SEO & Local Search Tracker</span>
          </h1>
          <p className="text-sm text-[#718096]">Track local search keywords with live Gemini SEO difficulty & placement advice persisted in database.</p>
        </div>

        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            type="text"
            value={kwInput}
            onChange={(e) => setKwInput(e.target.value)}
            placeholder="e.g., best dentist udaipur"
            className="px-3.5 py-2 text-xs rounded-xl border border-[#E5EDF1] bg-white w-56 focus:outline-none focus:border-[#0097B2]"
          />
          <button type="submit" disabled={adding} className="px-4 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer">
            {adding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{adding ? "Analyzing..." : "Analyze & Track"}</span>
          </button>
        </form>
      </div>

      <SectionAiBar agent={seoAgent} onRunAgent={onRunAgent} />

      <div className="gos-card overflow-x-auto">
        {keywords.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#718096]">
            No local keywords tracked yet. Add a target search keyword above to get AI placement guidance and save it.
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F9FB] border-b border-[#E5EDF1] text-[11px] uppercase text-[#718096]">
              <tr>
                <th className="py-3 px-4">Target Keyword</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">AI Optimization Guidance</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EDF1]">
              {keywords.map((k) => (
                <tr key={k.id} className="hover:bg-[#F5F9FB]/60">
                  <td className="py-3 px-4 font-semibold text-[#0B2545]">{k.term}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] font-semibold">{k.difficulty}</span>
                  </td>
                  <td className="py-3 px-4 text-[#172B3A] max-w-md">{k.aiAdvice}</td>
                  <td className="py-3 px-4 text-right">
                    <button type="button" onClick={() => onDeleteKeyword(k.id)} className="p-1.5 rounded-lg text-[#718096] hover:text-[#DC5656] cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export function CompetitorsView({ business, competitors = [], seoAgent, onRunAgent, onAddCompetitor, onDeleteCompetitor }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("4.5");
  const [reviews, setReviews] = useState("25");
  const [adding, setAdding] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim() || adding) return;
    setAdding(true);
    try {
      await onAddCompetitor({ name: name.trim(), rating: Number(rating), reviews: Number(reviews) });
      setName("");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Growth Tools</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Radar className="w-6 h-6 text-[#0097B2]" />
          <span>Competitor Intelligence</span>
        </h1>
        <p className="text-sm text-[#718096]">Add real local competitors to benchmark ratings and get Gemini positioning recommendations.</p>
      </div>

      <SectionAiBar agent={seoAgent} onRunAgent={onRunAgent} />

      <form onSubmit={handleAdd} className="gos-card p-4 flex flex-wrap items-end gap-3 text-xs">
        <div className="flex-1 min-w-[200px]">
          <label className="block font-semibold text-[#0B2545] mb-1">Competitor Business Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g., Udaipur Digital Hub" className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
        </div>
        <div className="w-28">
          <label className="block font-semibold text-[#0B2545] mb-1">Google Rating</label>
          <input type="number" step="0.1" max="5" min="1" value={rating} onChange={(e) => setRating(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
        </div>
        <div className="w-28">
          <label className="block font-semibold text-[#0B2545] mb-1">Reviews Count</label>
          <input type="number" value={reviews} onChange={(e) => setReviews(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
        </div>
        <button type="submit" disabled={adding} className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold flex items-center gap-1 cursor-pointer">
          {adding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
          <span>Add Competitor</span>
        </button>
      </form>

      <div className="gos-card overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F5F9FB] border-b border-[#E5EDF1] text-[11px] uppercase text-[#718096]">
            <tr>
              <th className="py-3 px-4">Business</th>
              <th className="py-3 px-4">Rating</th>
              <th className="py-3 px-4">Reviews</th>
              <th className="py-3 px-4">AI Differentiation Strategy</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EDF1]">
            <tr className="bg-[#E6F6F9]/50 font-semibold">
              <td className="py-3 px-4 text-[#0B2545]">{business?.name} (You)</td>
              <td className="py-3 px-4 text-[#0B2545]">{business?.rating || 5.0} ★</td>
              <td className="py-3 px-4 text-[#0B2545]">{business?.totalReviews || 0}</td>
              <td className="py-3 px-4 text-[#0097B2]">Active Workspace Benchmark</td>
              <td className="py-3 px-4 text-right text-[#718096]">—</td>
            </tr>
            {competitors.map((c) => (
              <tr key={c.id} className="hover:bg-[#F5F9FB]/50">
                <td className="py-3 px-4 font-bold text-[#0B2545]">{c.name}</td>
                <td className="py-3 px-4">{c.rating} ★</td>
                <td className="py-3 px-4">{c.reviews}</td>
                <td className="py-3 px-4 text-[#172B3A] max-w-md">{c.notes}</td>
                <td className="py-3 px-4 text-right">
                  <button type="button" onClick={() => onDeleteCompetitor(c.id)} className="p-1.5 rounded-lg text-[#718096] hover:text-[#DC5656] cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function WebsiteAnalyzerView({ business, latestScan, seoAgent, onRunAgent, onScanWebsite }) {
  const [url, setUrl] = useState(latestScan?.url || business?.website || "https://www.smnextgen.com");
  const [scanning, setScanning] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url.trim() || scanning) return;
    setScanning(true);
    try {
      await onScanWebsite(url.trim());
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Live HTTP Crawler + Gemini CRO</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Globe className="w-6 h-6 text-[#0097B2]" />
          <span>Live Website & Conversion Analyzer</span>
        </h1>
        <p className="text-sm text-[#718096]">Fetches any real website server-side to inspect HTTPS, speed latency, meta tags, H1s, schema, and conversion readiness.</p>
      </div>

      <SectionAiBar agent={seoAgent} onRunAgent={onRunAgent} />

      <form onSubmit={handleAnalyze} className="gos-card p-5 flex flex-col sm:flex-row gap-3">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
          placeholder="https://www.smnextgen.com"
          required
        />
        <button type="submit" disabled={scanning} className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
          {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
          <span>{scanning ? "Fetching & Auditing URL..." : "Run Live Website Scan"}</span>
        </button>
      </form>

      {latestScan ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(latestScan.findings || []).map((card) => (
              <div key={card.label} className="gos-card p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#718096]">
                  <span>{card.label}</span>
                  {card.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[#E9A23B]" />
                  )}
                </div>
                <div className="text-xl font-bold text-[#0B2545]">{card.score}/100</div>
                <p className="text-[11px] text-[#718096]">{card.status}</p>
              </div>
            ))}
          </div>

          <div className="gos-card p-5 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E5EDF1]">
              <div className="font-bold text-[#0B2545]">Scanned Live: {latestScan.url}</div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] font-bold">
                Overall Score: {latestScan.overallScore}/100 · {latestScan.latencyMs} ms
              </span>
            </div>
            {latestScan.meta?.title && (
              <div><strong className="text-[#0B2545]">Detected Title:</strong> {latestScan.meta.title}</div>
            )}
            {latestScan.meta?.h1Text && (
              <div><strong className="text-[#0B2545]">Detected H1:</strong> {latestScan.meta.h1Text}</div>
            )}
            {latestScan.aiRecommendations && (
              <div className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1]">
                <div className="font-bold text-[#0097B2] mb-1">Gemini AI Conversion & SEO Fixes:</div>
                <pre className="whitespace-pre-wrap font-sans text-[#172B3A] leading-relaxed">{latestScan.aiRecommendations}</pre>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="gos-card p-8 text-center text-xs text-[#718096]">
          Enter any live website URL above and click <strong>Run Live Website Scan</strong> to inspect real technical & conversion signals.
        </div>
      )}
    </div>
  );
}
