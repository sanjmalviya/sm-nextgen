"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Plus,
  ExternalLink,
  Shield,
  LogOut,
  Check,
  MapPin,
} from "lucide-react";
import { NAV_GROUPS } from "../lib/osData";
import OsIcon from "./OsIcon";

export default function GrowthOSSidebar({
  activeTab,
  setActiveTab,
  business,
  workspaces = [],
  activeWorkspaceId,
  onSwitchWorkspace,
  onOpenAddBusiness,
  currentUser,
  onSignOut,
  onOpenConnectGoogle,
  auditScore,
  unansweredReviewsCount = 0,
  unreadNotificationsCount = 0,
  pendingApprovalsCount = 0,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [wsOpen, setWsOpen] = useState(false);

  const isMasterAdmin = currentUser?.role === "ADMIN";
  const isGoogleConnected = business?.googleConnected;

  return (
    <aside
      className={`hidden md:flex flex-col shrink-0 bg-white border-r border-[#E5EDF1] h-screen sticky top-0 z-30 transition-all duration-200 select-none ${
        collapsed ? "w-[70px]" : "w-64"
      }`}
    >
      {/* Brand Row */}
      <div className="h-16 px-3.5 border-b border-[#E5EDF1] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0097B2] flex items-center justify-center shrink-0 shadow-sm">
            <span className="text-white font-heading font-extrabold text-sm tracking-tight">SM</span>
          </div>
          {!collapsed && (
            <div className="leading-tight truncate">
              <div className="text-sm font-heading font-bold text-[#0B2545] tracking-tight truncate">
                SM NextGen
              </div>
              <div className="text-[10px] font-semibold tracking-wider uppercase text-[#0097B2] truncate">
                Growth OS™
              </div>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="p-1.5 rounded-lg hover:bg-[#F5F9FB] text-[#718096] hover:text-[#0B2545] transition cursor-pointer shrink-0"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Workspace Selector */}
      {!collapsed && (
        <div className="px-3 py-2.5 border-b border-[#E5EDF1] relative shrink-0">
          <button
            type="button"
            onClick={() => setWsOpen((o) => !o)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F5F9FB] hover:bg-[#E6F6F9]/60 border border-[#E5EDF1] text-left transition cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#0B2545] truncate">
                {business?.name || "Select Workspace"}
              </div>
              <div className="text-[10px] text-[#718096] truncate flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-[#0097B2] shrink-0" />
                <span>{business?.city || business?.location || "Udaipur, Rajasthan"}</span>
              </div>
            </div>
            <ChevronsUpDown className="w-3.5 h-3.5 text-[#718096] shrink-0" />
          </button>

          {wsOpen && (
            <div className="absolute left-3 right-3 top-[62px] bg-white border border-[#E5EDF1] rounded-xl shadow-xl p-1.5 z-50 space-y-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#718096]">
                Workspaces ({workspaces.length})
              </div>
              {workspaces.map((w) => {
                const isCur = w.id === activeWorkspaceId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      onSwitchWorkspace(w.id);
                      setWsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition cursor-pointer ${
                      isCur
                        ? "bg-[#E6F6F9] text-[#0097B2] font-semibold"
                        : "hover:bg-[#F5F9FB] text-[#172B3A]"
                    }`}
                  >
                    <span className="truncate">{w.name}</span>
                    {isCur && <Check className="w-3.5 h-3.5 text-[#0097B2] shrink-0" />}
                  </button>
                );
              })}
              <div className="pt-1 border-t border-[#E5EDF1]">
                <button
                  type="button"
                  onClick={() => {
                    setWsOpen(false);
                    if (onOpenAddBusiness) onOpenAddBusiness();
                  }}
                  className="w-full flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0097B2] hover:bg-[#E6F6F9] transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Business</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 29-Module Navigation List */}
      <nav className="flex-1 overflow-y-auto gos-scrollbar py-3 px-2.5 space-y-4" aria-label="Growth OS Sidebar Navigation">
        {NAV_GROUPS.map((grp) => (
          <div key={grp.group}>
            {!collapsed && (
              <div className="px-2.5 pb-1.5 text-[10px] font-semibold tracking-wider text-[#718096] uppercase gos-eyebrow">
                {grp.group}
              </div>
            )}
            <div className="space-y-0.5">
              {grp.items.map((item) => {
                const isActive = activeTab === item.id;
                let badge = null;
                if (item.id === "growth-score" && auditScore > 0) {
                  badge = `${auditScore}`;
                } else if ((item.id === "reputation" || item.id === "gbp") && unansweredReviewsCount > 0) {
                  badge = `${unansweredReviewsCount}`;
                } else if (item.id === "notifications" && unreadNotificationsCount > 0) {
                  badge = `${unreadNotificationsCount}`;
                } else if (item.id === "ai-approvals" && pendingApprovalsCount > 0) {
                  badge = `${pendingApprovalsCount}`;
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    title={collapsed ? item.label : undefined}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
                      collapsed ? "justify-center" : ""
                    } ${
                      isActive
                        ? "bg-[#E6F6F9] text-[#0097B2] font-semibold"
                        : "text-[#172B3A] hover:bg-[#F5F9FB] hover:text-[#0B2545]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <OsIcon
                        name={item.icon}
                        className={`w-4 h-4 shrink-0 ${isActive ? "text-[#0097B2]" : "text-[#718096]"}`}
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!collapsed && badge && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isActive
                            ? "bg-[#0097B2] text-white"
                            : "bg-[#F5F9FB] text-[#0B2545] border border-[#E5EDF1]"
                        }`}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Master Admin Entry when role === ADMIN */}
        {isMasterAdmin && (
          <div>
            {!collapsed && (
              <div className="px-2.5 pb-1.5 text-[10px] font-semibold tracking-wider text-[#0097B2] uppercase gos-eyebrow">
                ADMINISTRATION
              </div>
            )}
            <button
              type="button"
              onClick={() => setActiveTab("admin")}
              title={collapsed ? "Master Admin" : undefined}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] transition cursor-pointer ${
                activeTab === "admin"
                  ? "bg-[#0B2545] text-white font-semibold"
                  : "text-[#0B2545] bg-[#EBF0F6]/60 hover:bg-[#EBF0F6]"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Shield className="w-4 h-4 shrink-0 text-[#0097B2]" />
                {!collapsed && <span className="truncate">Master Admin</span>}
              </div>
              {!collapsed && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#0097B2] text-white">
                  Owner
                </span>
              )}
            </button>
          </div>
        )}
      </nav>

      {/* Bottom Status & Actions */}
      <div className="p-2.5 border-t border-[#E5EDF1] space-y-1.5 shrink-0 bg-[#F5F9FB]/50">
        {!collapsed && (
          <button
            type="button"
            onClick={onOpenConnectGoogle}
            className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between transition cursor-pointer ${
              isGoogleConnected
                ? "bg-[#E9F8F1] border-[#16A36A]/25 text-[#16A36A]"
                : "bg-[#FEF6E8] border-[#E9A23B]/30 text-[#B47010]"
            }`}
          >
            <span className="truncate">{isGoogleConnected ? "GBP Live Connected" : "Connect Google Maps"}</span>
            <span className={`w-2 h-2 rounded-full ${isGoogleConnected ? "bg-[#16A36A]" : "bg-[#E9A23B]"}`} />
          </button>
        )}

        <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} gap-1`}>
          {!collapsed && (
            <Link
              href="/"
              className="flex-1 flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium text-[#718096] hover:bg-white hover:text-[#0B2545] transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>SM NextGen Site</span>
            </Link>
          )}
          <button
            type="button"
            onClick={onSignOut}
            className="p-2 rounded-xl text-[#718096] hover:text-[#DC5656] hover:bg-[#FCEEEE] transition cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
