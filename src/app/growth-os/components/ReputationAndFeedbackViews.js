"use client";

import React, { useState } from "react";
import {
  Star,
  MapPin,
  HeartHandshake,
  Sparkles,
  Copy,
  Check,
  Plus,
  Trash2,
  X,
  MessageSquare,
  Loader2,
} from "lucide-react";
import SectionAiBar from "./SectionAiBar";

export function ReputationAndGbpView({
  mode = "reputation", // "gbp" | "feedback" | "reputation"
  business,
  reviews = [],
  feedbacks = [],
  reputationAgent,
  onRunAgent,
  onPublishReply,
  onAddReview,
  onDeleteReview,
  onAddFeedback,
  onOpenConnectGoogle,
  showToast,
}) {
  const [tone, setTone] = useState("professional");
  const [drafts, setDrafts] = useState({});
  const [draftingId, setDraftingId] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWa, setCopiedWa] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [starRating, setStarRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  // Feedback form
  const [fbName, setFbName] = useState("");
  const [fbNps, setFbNps] = useState("9");
  const [fbComment, setFbComment] = useState("");
  const [fbSaving, setFbSaving] = useState(false);

  const realGmbUrl =
    business?.reviewUrl ||
    business?.gbpUrl ||
    "https://www.google.com/maps/place/SM+NextGen/@24.5869375,73.7379375,17z";

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + (r.rating || 5), 0) / reviews.length).toFixed(1)
      : business?.rating || "5.0";
  const unansweredCount = reviews.filter((r) => r.status === "UNANSWERED" || !r.response).length;

  const title =
    mode === "gbp"
      ? "Google Business Profile Manager"
      : mode === "feedback"
      ? "Customer Feedback & NPS Sentiment"
      : "Reputation & AI Review Autopilot";

  // Calls live Gemini AI endpoint (/api/growth-os/ai) for authentic review drafting
  const handleDraftReply = async (rev) => {
    setDraftingId(rev.id);
    try {
      const res = await fetch("/api/growth-os/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "review_reply",
          review: { author: rev.author, rating: rev.rating, text: rev.text },
          tone,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reply) {
        setDrafts((prev) => ({ ...prev, [rev.id]: data.reply }));
        if (showToast) showToast("Drafted personalized reply via Gemini AI!");
      }
    } finally {
      setDraftingId(null);
    }
  };

  const handlePublish = (rev) => {
    const txt = (drafts[rev.id] || "").trim();
    if (!txt) return;
    if (onPublishReply) onPublishReply(rev.id, txt);
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[rev.id];
      return next;
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewText.trim()) return;
    onAddReview({
      id: "rev-" + Date.now(),
      author: authorName.trim(),
      rating: Number(starRating),
      text: reviewText.trim(),
      date: "Verified Entry",
    });
    setIsAddOpen(false);
    setAuthorName("");
    setReviewText("");
  };

  return (
    <div className="space-y-5 gos-view-animate">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">
            {mode === "gbp" ? "Growth Tools" : "Sales & Customers"}
          </span>
          <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
            {mode === "gbp" ? (
              <MapPin className="w-6 h-6 text-[#0097B2]" />
            ) : mode === "feedback" ? (
              <HeartHandshake className="w-6 h-6 text-[#0097B2]" />
            ) : (
              <Star className="w-6 h-6 text-[#0097B2]" />
            )}
            <span>{title}</span>
          </h1>
          <p className="text-sm text-[#718096]">
            {business?.name} · {avgRating} ★ ({reviews.length} persisted reviews) · {unansweredCount} pending reply
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!business?.googleConnected && onOpenConnectGoogle && (
            <button type="button" onClick={onOpenConnectGoogle} className="px-3.5 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold cursor-pointer">
              Connect Google Listing
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(realGmbUrl);
              setCopiedLink(true);
              setTimeout(() => setCopiedLink(false), 2000);
              if (showToast) showToast("Copied Google Maps Review link!");
            }}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] flex items-center gap-1.5 cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#16A36A]" /> : <Copy className="w-3.5 h-3.5 text-[#0097B2]" />}
            <span>{copiedLink ? "Copied Link" : "Copy Review Link"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const msg = `Hi! Thank you for choosing ${business?.name || "SM NextGen"}. Could you spare 30 seconds to share your review on Google Maps? ${realGmbUrl}`;
              navigator.clipboard?.writeText(msg);
              setCopiedWa(true);
              setTimeout(() => setCopiedWa(false), 2000);
              if (showToast) showToast("Copied WhatsApp review invite!");
            }}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] flex items-center gap-1.5 cursor-pointer"
          >
            {copiedWa ? <Check className="w-3.5 h-3.5 text-[#16A36A]" /> : <MessageSquare className="w-3.5 h-3.5 text-[#16A36A]" />}
            <span>WhatsApp Invite</span>
          </button>
          <button type="button" onClick={() => setIsAddOpen(true)} className="px-3.5 py-2 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold flex items-center gap-1 cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Add Review
          </button>
        </div>
      </div>

      <SectionAiBar agent={reputationAgent} onRunAgent={onRunAgent} />

      {mode === "feedback" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!fbComment.trim() || fbSaving) return;
              setFbSaving(true);
              try {
                await onAddFeedback({ customerName: fbName.trim() || "Customer", npsScore: Number(fbNps), comment: fbComment.trim() });
                setFbName("");
                setFbComment("");
              } finally {
                setFbSaving(false);
              }
            }}
            className="gos-card p-5 lg:col-span-5 space-y-3 text-xs"
          >
            <h2 className="text-sm font-bold text-[#0B2545]">Log Customer Feedback (Gemini Sentiment)</h2>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Customer Name</label>
              <input value={fbName} onChange={(e) => setFbName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">NPS Score (0–10)</label>
              <input type="number" min="0" max="10" value={fbNps} onChange={(e) => setFbNps(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
            </div>
            <div>
              <label className="block font-semibold text-[#0B2545] mb-1">Feedback Comment</label>
              <textarea rows={3} value={fbComment} onChange={(e) => setFbComment(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
            </div>
            <button type="submit" disabled={fbSaving} className="w-full py-2.5 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">
              {fbSaving ? "Analyzing via Gemini..." : "Save & Analyze Feedback"}
            </button>
          </form>

          <div className="gos-card p-5 lg:col-span-7 space-y-3">
            <h2 className="text-sm font-bold text-[#0B2545]">Persisted Feedback Log ({feedbacks.length})</h2>
            {feedbacks.length === 0 ? (
              <div className="text-xs text-[#718096]">No customer feedback logged yet.</div>
            ) : (
              <div className="space-y-2.5">
                {feedbacks.map((fb) => (
                  <div key={fb.id} className="p-3.5 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0B2545]">{fb.customerName} · {fb.npsScore}/10</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#E6F6F9] text-[#0097B2] text-[10px] font-semibold">{fb.sentiment}</span>
                    </div>
                    <p className="text-[#172B3A]">{fb.comment}</p>
                    <p className="text-[11px] text-[#0097B2] font-medium">Next Action: {fb.aiAction}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tone Selector & KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="gos-card p-4">
          <div className="text-xs text-[#718096]">Average Rating</div>
          <div className="text-2xl font-bold text-[#0B2545] mt-1">{avgRating} ★</div>
        </div>
        <div className="gos-card p-4">
          <div className="text-xs text-[#718096]">Persisted Reviews</div>
          <div className="text-2xl font-bold text-[#0B2545] mt-1">{reviews.length}</div>
        </div>
        <div className="gos-card p-4">
          <div className="text-xs text-[#718096]">Pending Response</div>
          <div className="text-2xl font-bold text-[#0097B2] mt-1">{unansweredCount}</div>
        </div>
        <div className="gos-card p-4">
          <div className="text-xs text-[#718096] mb-1">Gemini AI Tone</div>
          <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#E5EDF1] bg-[#F5F9FB] text-[#0B2545] font-semibold">
            <option value="professional">Professional & Warm</option>
            <option value="friendly">Friendly & Casual</option>
            <option value="premium">Executive & Concise</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-3">
        {reviews.map((rev) => {
          const hasSavedReply = Boolean(rev.response);
          const draftVal = drafts[rev.id] ?? rev.response ?? "";
          return (
            <div key={rev.id} className="gos-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#E6F6F9] text-[#0097B2] font-bold text-xs flex items-center justify-center">
                    {(rev.author || "C").slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0B2545]">{rev.author}</div>
                    <div className="text-[11px] text-[#718096]">{"★".repeat(rev.rating || 5)} ({rev.rating || 5}/5) · {rev.date || "Recent"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${hasSavedReply ? "bg-[#E9F8F1] text-[#16A36A]" : "bg-[#FEF6E8] text-[#B47010]"}`}>
                    {hasSavedReply ? "Replied" : "Pending Reply"}
                  </span>
                  <button type="button" onClick={() => onDeleteReview(rev.id)} className="p-1.5 rounded-lg text-[#718096] hover:text-[#DC5656] cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#172B3A] leading-relaxed">{rev.text}</p>

              {hasSavedReply && !drafts[rev.id] ? (
                <div className="p-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs text-[#172B3A]">
                  <span className="font-semibold text-[#0097B2] block mb-0.5">Saved Business Reply:</span>
                  {rev.response}
                </div>
              ) : (
                <div className="space-y-2 pt-1">
                  {drafts[rev.id] !== undefined && (
                    <textarea
                      rows={2}
                      value={draftVal}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [rev.id]: e.target.value }))}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#0097B2]/40 bg-[#F5F9FB] text-[#0B2545]"
                    />
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={draftingId === rev.id}
                      onClick={() => handleDraftReply(rev)}
                      className="px-3 py-1.5 rounded-xl bg-[#E6F6F9] text-[#0097B2] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      {draftingId === rev.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                      <span>{draftingId === rev.id ? "Drafting..." : "Draft Reply via Gemini AI"}</span>
                    </button>
                    {drafts[rev.id] && (
                      <button
                        type="button"
                        onClick={() => handlePublish(rev)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white text-xs font-semibold cursor-pointer"
                      >
                        Approve & Save Reply (+2 pts)
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0B2545]">Log Customer Review</h3>
              <button type="button" onClick={() => setIsAddOpen(false)} className="p-1 text-[#718096] cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Customer Name</label>
                <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Star Rating</label>
                <select value={starRating} onChange={(e) => setStarRating(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1] bg-white">
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Review Text</label>
                <textarea rows={3} value={reviewText} onChange={(e) => setReviewText(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-[#718096] font-semibold cursor-pointer">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
