"use client";

import React, { useState } from "react";
import {
  Settings,
  ShieldCheck,
  RefreshCw,
  LogOut,
} from "lucide-react";

export default function SettingsTab({
  business,
  currency,
  setCurrency,
  onResetDemo,
  onDisconnectGoogle,
  onOpenConnectGoogle,
  onUpdateBusiness,
  onOpenOnboarding,
  onOpenPublicSite,
  onOpenAuthView,
  onSignOut,
}) {
  const [bizName, setBizName] = useState(business?.name || "SM NextGen");
  const [bizPhone, setBizPhone] = useState(business?.phone || "+91 88243 25438");
  const [bizAddress, setBizAddress] = useState(business?.address || "HPPQ+Q5V, Sunderwas, Ganapati Nagar, Udaipur, Rajasthan 313001");
  const [bizGoal, setBizGoal] = useState(business?.primaryGoal || "Get more calls");
  const [aiTone, setAiTone] = useState("Professional & Warm");
  const [savedMsg, setSavedMsg] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/growth-os/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: bizName.trim(),
          phone: bizPhone.trim(),
          address: bizAddress.trim(),
          primaryGoal: bizGoal,
          aiTone,
          currency,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSavedMsg("Workspace settings and business profile updated cleanly!");
        if (onUpdateBusiness && data.business) {
          onUpdateBusiness(data.business);
        }
      } else {
        setSavedMsg(data.error || "Could not update remote settings (updated locally).");
      }
    } catch (err) {
      if (onUpdateBusiness) {
        onUpdateBusiness({ ...business, name: bizName.trim(), phone: bizPhone.trim(), address: bizAddress.trim(), primaryGoal: bizGoal });
      }
      setSavedMsg("Saved business preferences in local workspace session.");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSavedMsg(""), 3500);
    }
  };

  return (
    <div className="space-y-6 gos-view-animate max-w-3xl">
      <div>
        <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Management</span>
        <h1 className="text-2xl font-bold text-[#0B2545] mt-0.5 flex items-center gap-2">
          <Settings className="w-6 h-6 text-[#0097B2]" />
          <span>Workspace & Platform Settings</span>
        </h1>
        <p className="text-sm text-[#718096]">
          Configure enterprise theme preferences, currency localization, and Google Business Profile connections.
        </p>
      </div>

      {savedMsg && (
        <div className="p-3.5 rounded-xl bg-[#E9F8F1] border border-[#16A36A]/25 text-[#16A36A] text-xs font-semibold">
          {savedMsg}
        </div>
      )}

      {/* Business Preferences Form */}
      <form onSubmit={handleSave} className="gos-card p-6 space-y-4 text-xs">
        <h2 className="text-base font-bold text-[#0B2545]">Business Information & AI Defaults</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Business Name</label>
            <input
              type="text"
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
            />
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Contact Phone</label>
            <input
              type="text"
              value={bizPhone}
              onChange={(e) => setBizPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-[#0B2545] mb-1">Registered Address & City</label>
          <input
            type="text"
            value={bizAddress}
            onChange={(e) => setBizAddress(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Primary Growth Goal</label>
            <select
              value={bizGoal}
              onChange={(e) => setBizGoal(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white"
            >
              <option value="Get more calls">Get more calls</option>
              <option value="Get more website visitors">Get more website visitors</option>
              <option value="Get more directions">Get more directions</option>
              <option value="Improve local visibility">Improve local visibility</option>
              <option value="Improve reviews">Improve reviews</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Default AI Reply Tone</label>
            <select
              value={aiTone}
              onChange={(e) => setAiTone(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white"
            >
              <option value="Professional & Warm">Professional & Warm</option>
              <option value="Friendly & Casual">Friendly & Casual</option>
              <option value="Polite & Apologetic">Polite & Apologetic</option>
              <option value="Premium & Executive">Premium & Executive</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold text-[#0B2545] mb-1">Display Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency && setCurrency(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold transition cursor-pointer"
          >
            {isSaving ? "Saving..." : "Save Workspace Settings"}
          </button>
        </div>
      </form>

      {/* Google Business Profile Integration */}
      <div className="gos-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0B2545]">Google Business Profile Connection</h2>
            <p className="text-xs text-[#718096]">Sync live reviews, Maps impressions, and verified telemetry.</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F6F9] text-[#0097B2] text-xs font-semibold">
            Light Enterprise UI
          </span>
        </div>

        {business?.googleConnected ? (
          <div className="p-4 rounded-xl bg-[#E9F8F1]/60 border border-[#16A36A]/25 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#16A36A] shrink-0" />
              <div>
                <div className="text-xs font-bold text-[#0B2545]">Google Maps Connected · {business?.name}</div>
                <div className="text-[11px] text-[#718096]">Place ID: {business?.placeId || "Verified Storefront"}</div>
              </div>
            </div>
            {onDisconnectGoogle && (
              <button
                type="button"
                onClick={onDisconnectGoogle}
                className="px-3.5 py-1.5 rounded-lg border border-[#DC5656]/40 text-[#DC5656] text-xs font-semibold hover:bg-[#FCEEEE] cursor-pointer"
              >
                Disconnect Profile
              </button>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-[#FEF6E8]/70 border border-[#E9A23B]/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-[#E9A23B] shrink-0" />
              <div>
                <div className="text-xs font-bold text-[#0B2545]">Google Profile Not Connected</div>
                <div className="text-[11px] text-[#718096]">Link your Google Business Profile to pull verified customer reviews.</div>
              </div>
            </div>
            {onOpenConnectGoogle && (
              <button
                type="button"
                onClick={onOpenConnectGoogle}
                className="px-4 py-2 rounded-xl bg-[#0097B2] text-white text-xs font-semibold cursor-pointer"
              >
                Connect Google Profile
              </button>
            )}
          </div>
        )}
      </div>

      {/* Mode Switchers & System Actions */}
      <div className="gos-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5EDF1]">
          <div>
            <div className="text-sm font-semibold text-[#0B2545]">Workspace Views & Onboarding</div>
            <div className="text-xs text-[#718096]">Switch to the Growth OS overview, client login portal, or add another business.</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {onOpenAuthView && (
              <button type="button" onClick={onOpenAuthView} className="px-3 py-1.5 rounded-lg border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] hover:bg-[#F5F9FB] cursor-pointer">
                Client Login View
              </button>
            )}
            {onOpenPublicSite && (
              <button type="button" onClick={onOpenPublicSite} className="px-3 py-1.5 rounded-lg border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] hover:bg-[#F5F9FB] cursor-pointer">
                Product Overview
              </button>
            )}
            {onOpenOnboarding && (
              <button type="button" onClick={onOpenOnboarding} className="px-3 py-1.5 rounded-lg bg-[#0097B2] text-white text-xs font-semibold cursor-pointer">
                Add Business Wizard
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetDemo}
            className="px-4 py-2 rounded-xl border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] hover:bg-[#F5F9FB] cursor-pointer"
          >
            Reset Demo Workspace State
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="px-4 py-2 rounded-xl border border-[#DC5656]/35 text-[#DC5656] hover:bg-[#FCEEEE] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
