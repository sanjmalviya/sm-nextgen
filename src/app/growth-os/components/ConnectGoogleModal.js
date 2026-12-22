"use client";

import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ExternalLink,
  MapPin,
  Star,
  Lock,
  UserCheck,
  Key,
} from "lucide-react";

export default function ConnectGoogleModal({
  isOpen,
  onClose,
  business,
  onConnectSuccess,
  currentUser,
}) {
  const [activeMode, setActiveMode] = useState("owner"); // "owner" | "custom" | "oauth"
  const [businessName, setBusinessName] = useState(business?.name || "SM NextGen");
  const [city, setCity] = useState(business?.city || "Udaipur, Rajasthan");
  const [mapsUrl, setMapsUrl] = useState("");
  const [gbpId, setGbpId] = useState("");
  const [ownerEmail, setOwnerEmail] = useState(currentUser?.email || "admin@smnextgen.com");

  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [verifiedListing, setVerifiedListing] = useState(null);

  if (!isOpen) return null;

  const userEmail = currentUser?.email || "admin@smnextgen.com";

  const handleVerify = async (e, directOwner = false) => {
    if (e) e.preventDefault();
    setVerifyError("");
    setVerifiedListing(null);
    setIsVerifying(true);

    try {
      const payload = directOwner
        ? {
            query: "SM NextGen",
            city: "Udaipur, Rajasthan",
            ownerEmail: userEmail,
            isOwnerVerified: true,
          }
        : {
            query: businessName,
            city,
            url: mapsUrl,
            gbpId,
            ownerEmail,
          };

      const res = await fetch("/api/google-business/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && data.verified && data.ownershipVerified && data.business) {
        setVerifiedListing(data.business);
      } else {
        setVerifyError(data.error || "Verification failed. No verified listing was found on Google Maps matching this information.");
      }
    } catch (err) {
      setVerifyError("Network error: Could not connect to Google verification service.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleConfirmSync = () => {
    if (!verifiedListing) return;
    onConnectSuccess(verifiedListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/45 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white border border-[#E5EDF1] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5EDF1] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B2545]">Connect Google Business Profile</h3>
              <p className="text-[11px] text-[#718096]">Authenticate ownership to sync reviews & Maps telemetry</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-[#718096] hover:bg-[#F5F9FB] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex border-b border-[#E5EDF1] bg-[#F5F9FB] px-6 pt-2.5 gap-4 overflow-x-auto text-xs font-semibold">
          {[
            { id: "owner", label: "Owner Quick-Connect", Icon: UserCheck },
            { id: "custom", label: "Verify Business Listing", Icon: Lock },
            { id: "oauth", label: "Google OAuth 2.0", Icon: ShieldCheck },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveMode(id)}
              className={`pb-2.5 border-b-2 flex items-center gap-1.5 shrink-0 cursor-pointer transition ${
                activeMode === id ? "border-[#0097B2] text-[#0097B2]" : "border-transparent text-[#718096] hover:text-[#0B2545]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {verifyError && (
            <div className="p-3.5 rounded-xl bg-[#FCEEEE] border border-[#DC5656]/30 text-[#DC5656] space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Verification Notice</span>
              </div>
              <p className="text-[11px]">{verifyError}</p>
            </div>
          )}

          {verifiedListing ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#E9F8F1] border border-[#16A36A]/25 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white text-[#16A36A] text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3" /> Verified Listing Found
                  </span>
                  {verifiedListing.rating > 0 && (
                    <span className="inline-flex items-center gap-1 text-[#0B2545] font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#E9A23B] text-[#E9A23B]" />
                      {verifiedListing.rating} ({verifiedListing.totalReviews})
                    </span>
                  )}
                </div>
                <div className="text-base font-bold text-[#0B2545]">{verifiedListing.name}</div>
                <div className="text-[11px] text-[#718096] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0097B2]" />
                  <span>{verifiedListing.address || verifiedListing.city}</span>
                </div>
                {verifiedListing.mapsUrl && (
                  <a href={verifiedListing.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0097B2] hover:underline">
                    <span>Open on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="flex gap-2">
                <button type="button" onClick={() => setVerifiedListing(null)} className="px-4 py-2.5 rounded-xl border border-[#E5EDF1] font-semibold text-[#718096] cursor-pointer">
                  Back
                </button>
                <button type="button" onClick={handleConfirmSync} className="flex-1 py-2.5 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">
                  Confirm & Sync Listing
                </button>
              </div>
            </div>
          ) : (
            <>
              {activeMode === "owner" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-2">
                    <div className="font-bold text-[#0B2545]">SM NextGen Official Google Business Profile</div>
                    <p className="text-[#718096]">Logged in as <strong>{userEmail}</strong>. Connect and verify headquarters in Ganapati Nagar, Udaipur.</p>
                  </div>
                  <button
                    type="button"
                    disabled={isVerifying}
                    onClick={(e) => handleVerify(e, true)}
                    className="w-full py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                    <span>{isVerifying ? "Verifying Listing..." : "Connect & Sync SM NextGen Profile"}</span>
                  </button>
                </div>
              )}

              {activeMode === "custom" && (
                <form onSubmit={(e) => handleVerify(e, false)} className="space-y-3">
                  <div>
                    <label className="block font-semibold text-[#0B2545] mb-1">Business Name *</label>
                    <input value={businessName} onChange={(e) => setBusinessName(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#0B2545] mb-1">City</label>
                      <input value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#0B2545] mb-1">Managing Email *</label>
                      <input type="email" value={ownerEmail} onChange={(e) => setOwnerEmail(e.target.value)} required className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0B2545] mb-1">Google Business Profile ID (Optional)</label>
                    <div className="relative">
                      <Key className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-2.5" />
                      <input value={gbpId} onChange={(e) => setGbpId(e.target.value)} className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E5EDF1]" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#0B2545] mb-1">Google Maps URL</label>
                    <input value={mapsUrl} onChange={(e) => setMapsUrl(e.target.value)} placeholder="https://maps.app.goo.gl/..." className="w-full px-3 py-2 rounded-xl border border-[#E5EDF1]" />
                  </div>
                  <button type="submit" disabled={isVerifying} className="w-full py-2.5 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">
                    {isVerifying ? "Verifying..." : "Verify & Connect Profile"}
                  </button>
                </form>
              )}

              {activeMode === "oauth" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] space-y-1.5">
                    <div className="font-bold text-[#0B2545]">Official Google Business Profile API OAuth 2.0</div>
                    <p className="text-[#718096]">Authorize read/write access via Google Cloud to sync real reviews, calls, and map search impressions.</p>
                  </div>
                  <a
                    href="/api/auth/google"
                    className="w-full py-2.5 rounded-xl bg-[#0B2545] text-white font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Sign in with Google (OAuth 2.0)</span>
                  </a>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
