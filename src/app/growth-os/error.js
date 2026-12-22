"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw, ShieldCheck } from "lucide-react";

export default function GrowthOSError({ error, reset }) {
  useEffect(() => {
    console.error("Growth OS Route Error:", error);
  }, [error]);

  const handleResetSession = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("sm_growth_os_session");
        localStorage.removeItem("sm_growth_os_data");
      } catch (e) {}
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FB] flex items-center justify-center p-6 text-[#172B3A] font-sans">
      <div className="max-w-md w-full bg-white border border-[#E5EDF1] rounded-2xl p-8 text-center space-y-6 shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[#FEF6E8] border border-[#E9A23B]/30 text-[#E9A23B] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-heading font-bold text-[#0B2545]">
            Workspace Recovery Mode
          </h2>
          <p className="text-xs text-[#718096] leading-relaxed">
            SM NextGen Growth OS™ encountered a temporary client-side state issue. Reload cleanly or reset your local workspace session below.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => (reset ? reset() : window.location.reload())}
            className="w-full py-3 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Platform</span>
          </button>

          <button
            type="button"
            onClick={handleResetSession}
            className="w-full py-3 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] hover:border-[#0097B2] text-[#0B2545] font-semibold text-xs transition cursor-pointer"
          >
            <span>Reset Demo Session & Return</span>
          </button>
        </div>

        <div className="pt-4 border-t border-[#E5EDF1] flex items-center justify-center gap-2 text-[11px] text-[#718096]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#16A36A]" />
          <span>SM NextGen Growth OS™ · Udaipur, India</span>
        </div>
      </div>
    </div>
  );
}
