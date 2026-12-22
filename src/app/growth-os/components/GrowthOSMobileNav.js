"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Gauge,
  Kanban,
  MessageCircle,
  Grid,
  X,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { NAV_GROUPS } from "../lib/osData";
import OsIcon from "./OsIcon";

export default function GrowthOSMobileNav({
  activeTab,
  setActiveTab,
  unansweredCount = 0,
  onOpenConnectGoogle,
  isGoogleConnected = false,
  onOpenAiDrawer,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {drawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center bg-[#0B2545]/45 backdrop-blur-xs">
          <div className="fixed inset-0" onClick={() => setDrawerOpen(false)} />
          <div className="relative w-full max-w-lg max-h-[82vh] bg-white border-t border-[#E5EDF1] rounded-t-3xl p-5 shadow-2xl z-10 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EDF1] shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#0097B2]" />
                <h3 className="font-heading font-bold text-sm text-[#0B2545]">All Growth OS Modules</h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg text-[#718096] hover:bg-[#F5F9FB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-4">
              {!isGoogleConnected && onOpenConnectGoogle && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenConnectGoogle();
                  }}
                  className="w-full p-3 rounded-2xl bg-[#FEF6E8] border border-[#E9A23B]/30 text-left flex items-center gap-3 cursor-pointer"
                >
                  <AlertTriangle className="w-5 h-5 text-[#E9A23B] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#0B2545]">Connect Google Business Profile</div>
                    <div className="text-[11px] text-[#718096]">Sync reviews, score, and local maps data</div>
                  </div>
                </button>
              )}

              {NAV_GROUPS.map((grp) => (
                <div key={grp.group}>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#718096] mb-1.5 px-1">
                    {grp.group}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {grp.items.map((item) => {
                      const active = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveTab(item.id);
                            setDrawerOpen(false);
                          }}
                          className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                            active
                              ? "bg-[#E6F6F9] border-[#0097B2]/40 text-[#0097B2] font-semibold"
                              : "bg-[#F5F9FB]/60 border-[#E5EDF1] text-[#172B3A]"
                          }`}
                        >
                          <OsIcon name={item.icon} className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom App Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EDF1] px-2 py-1.5 flex items-center justify-around">
        {[
          { id: "dashboard", label: "Home", Icon: LayoutDashboard },
          { id: "growth-score", label: "Score", Icon: Gauge },
          { id: "crm-pipeline", label: "CRM", Icon: Kanban },
          { id: "reputation", label: "Reviews", Icon: MessageCircle, badge: unansweredCount },
        ].map(({ id, label, Icon, badge }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold transition cursor-pointer ${
                active ? "text-[#0097B2]" : "text-[#718096]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
              {badge > 0 && (
                <span className="absolute -top-0.5 right-1 w-4 h-4 rounded-full bg-[#DC5656] text-white text-[9px] flex items-center justify-center font-bold">
                  {badge}
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => (onOpenAiDrawer ? onOpenAiDrawer() : setActiveTab("ai-advisor"))}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold text-[#0097B2] cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Advisor</span>
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-semibold text-[#718096] cursor-pointer"
        >
          <Grid className="w-4 h-4" />
          <span>Modules</span>
        </button>
      </nav>
    </>
  );
}
