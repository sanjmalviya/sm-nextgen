"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Sparkles,
  RefreshCw,
  LogOut,
  Search,
  Bell,
  HelpCircle,
} from "lucide-react";

import "./growth-os.css";

import {
  DEFAULT_KPI,
  DEFAULT_AUDIT_CATEGORIES,
} from "./lib/initialData";
import { storageService } from "./lib/supabaseClient";
import { ALL_NAV_ITEMS } from "./lib/osData";

import PublicLanding from "./components/PublicLanding";
import AuthScreen from "./components/AuthScreen";
import OnboardingFlow from "./components/OnboardingFlow";
import GrowthOSSidebar from "./components/GrowthOSSidebar";
import GrowthOSMobileNav from "./components/GrowthOSMobileNav";
import ConnectGoogleModal from "./components/ConnectGoogleModal";
import AiAdvisorDrawer from "./components/AiAdvisorDrawer";
import DashboardTab from "./components/DashboardTab";
import AdminTab from "./components/AdminTab";

import {
  MyBusinessView,
  GrowthScoreView,
  SeoLocalView,
  CompetitorsView,
  WebsiteAnalyzerView,
} from "./components/GrowthScoreAndSeoViews";
import {
  AiMarketingStudioView,
  SocialMediaView,
  AdvertisingView,
  AiAdvisorFullView,
} from "./components/MarketingAndSocialViews";
import {
  CrmPipelineView,
  LeadsAndContactsView,
  WhatsAppAutomationView,
} from "./components/SalesAndCrmViews";
import { ReputationAndGbpView } from "./components/ReputationAndFeedbackViews";
import {
  AutomationCenterView,
  AiAgentsView,
  WorkflowBuilderView,
  NotificationsView,
  AnalyticsAndReportsView,
  TeamView,
  IntegrationsView,
  BillingView,
  HelpSupportView,
} from "./components/AutomationAndManagementViews";
import SettingsTab from "./components/SettingsTab";
import {
  AiWorkforceDashboardView,
  AiEmployeesDirectoryView,
  AiTasksBoardView,
} from "./components/WorkforceCoreViews";
import {
  HumanApprovalsView,
  SharedBusinessMemoryView,
  AiProvidersSettingsView,
} from "./components/WorkforceGovViews";

class TabErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Tab crash prevented:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="gos-card p-8 text-center space-y-4 max-w-lg mx-auto my-12">
          <div className="w-12 h-12 rounded-2xl bg-[#E6F6F9] text-[#0097B2] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-lg text-[#0B2545]">Module Refreshing</h3>
          <p className="text-xs text-[#718096]">Click below to reload this module cleanly.</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="px-5 py-2.5 rounded-xl bg-[#0097B2] text-white text-xs font-semibold cursor-pointer"
          >
            Reload Module
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function GrowthOSClient() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [viewMode, setViewMode] = useState("landing"); // "landing" | "auth" | "onboarding" | "app"
  const [authInitialMode, setAuthInitialMode] = useState("login");
  const [hasCompletedProfile, setHasCompletedProfile] = useState(false);

  // Real Workspaces & Business Selector State
  const [workspaces, setWorkspaces] = useState([]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState(null);

  // Shell & UI Preferences
  const [activeTab, setActiveTab] = useState("dashboard");
  const [currency, setCurrency] = useState("INR");
  const [toast, setToast] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isConnectGoogleOpen, setIsConnectGoogleOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [visibleKpis, setVisibleKpis] = useState([
    "revenue",
    "totalLeads",
    "convRate",
    "adSpend",
    "roas",
    "webTraffic",
    "gbpViews",
    "rating",
  ]);

  // Real Persisted Collections from Backend DB
  const [kpi, setKpi] = useState(DEFAULT_KPI);
  const [auditScore, setAuditScore] = useState(0);
  const [auditCategories, setAuditCategories] = useState(DEFAULT_AUDIT_CATEGORIES);
  const [auditFactors, setAuditFactors] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [leads, setLeads] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [competitors, setCompetitors] = useState([]);
  const [posts, setPosts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [aiEmployees, setAiEmployees] = useState([]);
  const [agentRuns, setAgentRuns] = useState([]);
  const [whatsappFlows, setWhatsappFlows] = useState([]);
  const [automations, setAutomations] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [dbIntegrations, setDbIntegrations] = useState([]);
  const [metricsSnapshot, setMetricsSnapshot] = useState(null);
  const [latestWebsiteScan, setLatestWebsiteScan] = useState(null);
  const [workforceData, setWorkforceData] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const bParam = (bizId) => (bizId ? `?businessId=${encodeURIComponent(bizId)}` : "");

  // Hydrate complete workspace from live API routes
  const refreshAllData = async (bizIdOverride) => {
    const q = bParam(bizIdOverride || activeWorkspaceId);
    try {
      const [bizRes, auditRes, revRes, tasksRes, wsDataRes, wfRes] = await Promise.all([
        fetch(`/api/growth-os/business${q}`),
        fetch(`/api/growth-os/audit${q}`),
        fetch(`/api/growth-os/reviews${q}`),
        fetch(`/api/growth-os/tasks${q}`),
        fetch(`/api/growth-os/workspace-data${q}`),
        fetch(`/api/growth-os/workforce${q}`),
      ]);

      if (bizRes.ok) {
        const bizData = await bizRes.json();
        if (Array.isArray(bizData.businesses)) {
          setWorkspaces(bizData.businesses);
        }
        const biz = bizData.activeBusiness || bizData.business;
        if (biz) {
          setActiveWorkspaceId(biz.id);
        }
      }

      if (auditRes.ok) {
        const auditData = await auditRes.json();
        if (auditData.audit) {
          setAuditScore(auditData.audit.score ?? auditData.audit.overallScore ?? 0);
          setAuditFactors(auditData.audit.factors || []);
          if (auditData.audit.breakdown && Object.keys(auditData.audit.breakdown).length > 0) {
            const cats = Object.entries(auditData.audit.breakdown).map(([k, v]) => ({
              id: k,
              name: k.charAt(0).toUpperCase() + k.slice(1).replace(/([A-Z])/g, " $1"),
              score: v.score || 0,
              maxScore: v.max || 25,
              status: v.score >= (v.max || 25) * 0.8 ? "OPTIMIZED" : v.score >= (v.max || 25) * 0.5 ? "ATTENTION" : "CRITICAL",
            }));
            setAuditCategories(cats);
          }
          setOpportunities(
            (auditData.audit.opportunities || auditData.audit.recommendations || []).map((r) => ({
              id: r.id,
              title: r.title,
              impact: r.impact,
              points: r.points || r.potentialScoreGain || 5,
              actionTab: r.actionTab === "reviews" ? "reputation" : "growth-score",
              description: r.recommendedAction || r.description || r.fixAction,
            }))
          );
        }
      }

      if (revRes.ok) {
        const revData = await revRes.json();
        if (Array.isArray(revData.reviews)) setReviews(revData.reviews);
        if (revData.kpi) {
          setKpi((prev) => ({
            ...prev,
            rating: revData.kpi.averageRating || prev.rating,
            totalReviews: revData.kpi.totalReviews || prev.totalReviews,
            unansweredReviews: revData.kpi.unansweredReviews || 0,
          }));
        }
      }

      if (tasksRes.ok) {
        const tasksData = await tasksRes.json();
        if (Array.isArray(tasksData.tasks)) setTasks(tasksData.tasks);
      }

      if (wsDataRes.ok) {
        const ws = await wsDataRes.json();
        setLeads(ws.leads || []);
        setCampaigns(ws.campaigns || []);
        setKeywords(ws.keywords || []);
        setCompetitors(ws.competitors || []);
        setPosts(ws.posts || []);
        setFeedbacks(ws.feedbacks || []);
        setAiEmployees(ws.aiEmployees || []);
        setAgentRuns(ws.agentRuns || []);
        setWhatsappFlows(ws.whatsappFlows || []);
        setAutomations(ws.automations || []);
        setWorkflows(ws.workflows || []);
        setNotifications(ws.notifications || []);
        setTeamMembers(ws.teamMembers || []);
        setDbIntegrations(ws.integrations || []);
        setMetricsSnapshot(ws.metricsSnapshot || null);
        setLatestWebsiteScan(ws.latestWebsiteScan || null);
        if (ws.settings?.currency) setCurrency(ws.settings.currency);
      }

      if (wfRes.ok) {
        const wf = await wfRes.json();
        if (wf.success) setWorkforceData(wf);
      }
    } catch (e) {
      console.warn("Failed refreshing workspace data:", e);
    }
  };

  // Strict server-side JWT authentication check on mount (NO unauthenticated localStorage/demo bypass)
  useEffect(() => {
    async function verifyServerSession() {
      const urlParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const requestedAuth = urlParams?.get("auth") || urlParams?.get("login") || urlParams?.get("app");

      try {
        const res = await fetch("/api/growth-os/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setCurrentUser(data.user);
            setActiveWorkspace(data.workspace || null);
            setHasCompletedProfile(Boolean(data.hasCompletedProfile));
            if (Array.isArray(data.businesses) && data.businesses.length > 0) {
              setWorkspaces(data.businesses);
              const firstId = data.activeBusiness?.id || data.businesses[0].id;
              setActiveWorkspaceId(firstId);
              if (data.hasCompletedProfile) {
                await refreshAllData(firstId);
              }
            }
            setViewMode(data.hasCompletedProfile ? "app" : "onboarding");

            if (urlParams?.get("google_connected") === "true") {
              const email = urlParams.get("google_email") || "";
              showToast(`Google Business Profile connected${email ? ` (${email})` : ""}!`);
              window.history.replaceState({}, document.title, window.location.pathname);
            } else if (urlParams?.get("google_error")) {
              showToast(`Google OAuth error: ${urlParams.get("google_error")}`);
              window.history.replaceState({}, document.title, window.location.pathname);
            }
            setIsCheckingAuth(false);
            return;
          }
        }
      } catch (err) {
        console.error("Auth verification error:", err);
      }

      // Strictly clear any unverified local storage session and require real login
      storageService.clearSession();
      setCurrentUser(null);
      setHasCompletedProfile(false);
      if (requestedAuth) {
        setAuthInitialMode(requestedAuth === "signup" ? "signup" : "login");
        setViewMode("auth");
      } else {
        setViewMode("landing");
      }
      setIsCheckingAuth(false);
    }

    verifyServerSession();
  }, []);

  const currentBusiness = useMemo(
    () => workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0] || null,
    [workspaces, activeWorkspaceId]
  );

  // Agent lookup helpers by agentKey
  const getAgent = (key) => aiEmployees.find((a) => a.agentKey === key) || null;

  const handleLoginSuccess = async (user, workspace, profileComplete, msg) => {
    setCurrentUser(user);
    setHasCompletedProfile(Boolean(profileComplete));
    setViewMode(profileComplete ? "app" : "onboarding");
    if (workspace) setActiveWorkspace(workspace);
    if (profileComplete) {
      await refreshAllData();
    }
    showToast(msg || "Signed in cleanly!");
  };

  const handleProfileComplete = async (savedBiz) => {
    setHasCompletedProfile(true);
    setViewMode("app");
    if (savedBiz) {
      setWorkspaces((prev) => [savedBiz, ...prev.filter((w) => w.id !== savedBiz.id)]);
      setActiveWorkspaceId(savedBiz.id);
      await refreshAllData(savedBiz.id);
    } else {
      await refreshAllData();
    }
    showToast(`Live workspace activated for ${savedBiz?.name || "your business"}!`);
  };

  const handleSignOut = async () => {
    try {
      await fetch("/api/growth-os/auth/logout", { method: "POST" });
    } catch (e) {}
    storageService.clearSession();
    setCurrentUser(null);
    setHasCompletedProfile(false);
    setWorkspaces([]);
    setActiveWorkspaceId(null);
    setViewMode("landing");
    setActiveTab("dashboard");
    showToast("Signed out cleanly.");
  };

  const handleSwitchBusiness = async (bizId) => {
    setActiveWorkspaceId(bizId);
    await refreshAllData(bizId);
    const biz = workspaces.find((w) => w.id === bizId);
    showToast(`Switched business to ${biz?.name || "Workspace"}`);
  };

  // --- REAL BACKEND ACTION HANDLERS ---

  const handleRunAgent = async (agentKey, customTask) => {
    try {
      const res = await fetch(`/api/growth-os/agents${bParam()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run_single", agentKey, customTask }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.aiEmployees) setAiEmployees(data.aiEmployees);
        if (data.agentRuns) setAgentRuns(data.agentRuns);
        const notifRes = await fetch(`/api/growth-os/notifications${bParam()}`);
        if (notifRes.ok) {
          const nd = await notifRes.json();
          setNotifications(nd.notifications || []);
        }
        showToast(`${data.result?.agent?.name || "AI Employee"} completed task!`);
        return data.result;
      }
      showToast(data.error || "Agent run failed.");
    } catch (e) {
      showToast("Network error running AI agent.");
    }
    return null;
  };

  const handleRunAllAgents = async () => {
    try {
      const res = await fetch(`/api/growth-os/agents${bParam()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run_all" }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.aiEmployees) setAiEmployees(data.aiEmployees);
        if (data.agentRuns) setAgentRuns(data.agentRuns);
        showToast(`Completed company AI standup across ${data.executedCount} active AI Employees!`);
      }
    } catch (e) {
      showToast("Failed running standup.");
    }
  };

  const handleUpdateAgent = async (agentKey, updates) => {
    const res = await fetch(`/api/growth-os/agents${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agentKey, ...updates }),
    });
    const data = await res.json();
    if (res.ok && data.aiEmployees) {
      setAiEmployees(data.aiEmployees);
      showToast("AI Employee configuration saved.");
    }
  };

  const handleSaveMetricsSnapshot = async (payload) => {
    const res = await fetch(`/api/growth-os/workspace-data${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.metricsSnapshot) {
      setMetricsSnapshot(data.metricsSnapshot);
      showToast("Live metrics saved to database!");
    } else {
      showToast(data.error || "Could not save metrics.");
    }
  };

  const handleSaveBusiness = async (updates) => {
    const res = await fetch(`/api/growth-os/business${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (res.ok && data.business) {
      setWorkspaces((prev) => prev.map((w) => (w.id === data.business.id ? data.business : w)));
      showToast("Business profile saved to database!");
    } else {
      showToast(data.error || "Failed saving business profile.");
    }
  };

  const handleRunLiveAudit = async () => {
    const res = await fetch(`/api/growth-os/audit${bParam()}`, { method: "POST" });
    const data = await res.json();
    if (res.ok && data.success) {
      setAuditScore(data.score);
      setAuditFactors(data.factors || []);
      setOpportunities(data.opportunities || []);
      await refreshAllData();
      showToast(data.message || `Live Audit Complete: ${data.score}/100`);
    } else {
      showToast(data.error || "Audit failed.");
    }
  };

  const handleAddKeyword = async (term) => {
    const res = await fetch(`/api/growth-os/keywords${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ term }),
    });
    const data = await res.json();
    if (res.ok && data.keyword) {
      setKeywords((prev) => [data.keyword, ...prev]);
      showToast(`Tracked keyword "${term}" with AI SEO guidance.`);
    }
  };

  const handleDeleteKeyword = async (id) => {
    await fetch(`/api/growth-os/keywords?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setKeywords((prev) => prev.filter((k) => k.id !== id));
    showToast("Keyword removed.");
  };

  const handleAddCompetitor = async (comp) => {
    const res = await fetch(`/api/growth-os/competitors${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(comp),
    });
    const data = await res.json();
    if (res.ok && data.competitor) {
      setCompetitors((prev) => [...prev, data.competitor]);
      showToast(`Added competitor "${data.competitor.name}" with AI analysis.`);
    }
  };

  const handleDeleteCompetitor = async (id) => {
    await fetch(`/api/growth-os/competitors?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setCompetitors((prev) => prev.filter((c) => c.id !== id));
    showToast("Competitor removed.");
  };

  const handleScanWebsite = async (url) => {
    const res = await fetch(`/api/growth-os/website-scan${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (res.ok && data.scan) {
      setLatestWebsiteScan(data.scan);
      showToast(`Scanned ${data.scan.url} (${data.scan.latencyMs}ms)!`);
    } else {
      showToast(data.error || "Could not reach URL.");
    }
  };

  const handleSavePostToDb = async (postPayload) => {
    const res = await fetch(`/api/growth-os/posts${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postPayload),
    });
    const data = await res.json();
    if (res.ok && data.post) {
      setPosts((prev) => [data.post, ...prev]);
      showToast("Saved post to Social Calendar!");
    } else {
      showToast(data.error || "Could not save post.");
    }
  };

  const handleUpdatePostStatus = async (id, status) => {
    const res = await fetch(`/api/growth-os/posts${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
      showToast(`Post status updated to ${status}.`);
    }
  };

  const handleDeletePost = async (id) => {
    await fetch(`/api/growth-os/posts?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setPosts((prev) => prev.filter((p) => p.id !== id));
    showToast("Post deleted.");
  };

  const handleCreateCampaign = async (payload) => {
    const res = await fetch(`/api/growth-os/campaigns${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.campaign) {
      setCampaigns((prev) => [data.campaign, ...prev]);
      showToast(`Campaign "${data.campaign.name}" saved!`);
    }
  };

  const handleToggleCampaign = async (id, nextStatus) => {
    const res = await fetch(`/api/growth-os/campaigns${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });
    const data = await res.json();
    if (res.ok && data.campaign) {
      setCampaigns((prev) => prev.map((c) => (c.id === id ? data.campaign : c)));
      showToast(`Campaign status -> ${nextStatus}`);
    }
  };

  const handleDeleteCampaign = async (id) => {
    await fetch(`/api/growth-os/campaigns?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    showToast("Campaign deleted.");
  };

  const handleAddLead = async (leadPayload) => {
    const res = await fetch(`/api/growth-os/leads${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leadPayload),
    });
    const data = await res.json();
    if (res.ok && data.lead) {
      setLeads((prev) => [data.lead, ...prev]);
      showToast(`Lead "${data.lead.name}" saved to CRM!`);
    }
  };

  const handleImportLeadsCsv = async (rows) => {
    const res = await fetch(`/api/growth-os/leads${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ leads: rows }),
    });
    const data = await res.json();
    if (res.ok && data.leads) {
      setLeads((prev) => [...data.leads.reverse(), ...prev]);
      showToast(`Imported ${data.count} leads cleanly!`);
    }
  };

  const handleAdvanceLead = async (id, nextStage) => {
    const res = await fetch(`/api/growth-os/leads${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stage: nextStage }),
    });
    const data = await res.json();
    if (res.ok && data.lead) {
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      showToast(`Deal moved to ${nextStage}!`);
    }
  };

  const handleDeleteLead = async (id) => {
    await fetch(`/api/growth-os/leads?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setLeads((prev) => prev.filter((l) => l.id !== id));
    showToast("Lead removed.");
  };

  const handleGenerateLeadFollowUp = async (leadId) => {
    const res = await fetch(`/api/growth-os/leads${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "ai_followup", leadId }),
    });
    const data = await res.json();
    return data.draft || null;
  };

  const handleToggleWhatsAppFlow = async (id, active) => {
    const res = await fetch(`/api/growth-os/whatsapp${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active }),
    });
    const data = await res.json();
    if (res.ok && data.flow) {
      setWhatsappFlows((prev) => prev.map((f) => (f.id === id ? data.flow : f)));
      showToast("WhatsApp automation rule updated.");
    }
  };

  const handleSendWhatsAppTest = async (payload) => {
    const res = await fetch(`/api/growth-os/whatsapp${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      if (data.flows) setWhatsappFlows(data.flows);
      if (data.createdLead) {
        setLeads((prev) => [data.createdLead, ...prev]);
        showToast("AI replied & created real CRM Lead!");
      }
      return data;
    }
    showToast(data.error || "WhatsApp test failed.");
    return null;
  };

  const handleAddReview = async (newRev) => {
    const res = await fetch(`/api/growth-os/reviews${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRev),
    });
    const data = await res.json();
    if (res.ok && data.review) {
      setReviews((prev) => [data.review, ...prev]);
      showToast(`Saved review from ${newRev.author}!`);
    }
  };

  const handleDeleteReview = async (id) => {
    await fetch(`/api/growth-os/reviews?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`, { method: "DELETE" });
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast("Review deleted.");
  };

  const handlePublishReply = async (reviewId, replyText) => {
    const res = await fetch(`/api/growth-os/reviews${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: reviewId, response: replyText }),
    });
    if (res.ok) {
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status: "ANSWERED", response: replyText } : r)));
      showToast("Review response saved to database!");
    }
  };

  const handleAddFeedback = async (payload) => {
    const res = await fetch(`/api/growth-os/feedback${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.feedback) {
      setFeedbacks((prev) => [data.feedback, ...prev]);
      showToast("Customer feedback analyzed & saved!");
    }
  };

  const handleToggleAutomationRule = async (id, active) => {
    const res = await fetch(`/api/growth-os/automations${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "rule", id, active }),
    });
    const data = await res.json();
    if (res.ok && data.rule) {
      setAutomations((prev) => prev.map((r) => (r.id === id ? data.rule : r)));
      showToast("Automation rule toggled.");
    }
  };

  const handleExecuteAutomationRule = async (ruleId) => {
    const res = await fetch(`/api/growth-os/automations${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "run_rule", ruleId }),
    });
    const data = await res.json();
    if (res.ok && data.rules) {
      setAutomations(data.rules);
      showToast("Automation rule executed live!");
      return data;
    }
    return null;
  };

  const handleCreateAutomationRule = async (payload) => {
    const res = await fetch(`/api/growth-os/automations${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.rule) {
      setAutomations((prev) => [...prev, data.rule]);
      showToast("New automation rule created!");
    }
  };

  const handleSaveWorkflowSteps = async (workflowId, nextSteps) => {
    const res = await fetch(`/api/growth-os/automations${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "workflow", id: workflowId, steps: nextSteps }),
    });
    const data = await res.json();
    if (res.ok && data.workflow) {
      setWorkflows((prev) => prev.map((w) => (w.id === data.workflow.id ? data.workflow : w)));
      showToast("Workflow steps saved.");
    }
  };

  const handleExecuteWorkflow = async (workflowId, steps) => {
    const res = await fetch(`/api/growth-os/automations${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "execute_workflow", workflowId, steps }),
    });
    const data = await res.json();
    if (res.ok && data.workflows) {
      setWorkflows(data.workflows);
      showToast("Executed workflow live across all steps!");
      return data;
    }
    return null;
  };

  const handleMarkAllRead = async () => {
    const res = await fetch(`/api/growth-os/notifications${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markAll: true }),
    });
    const data = await res.json();
    if (res.ok && data.notifications) setNotifications(data.notifications);
    showToast("Notifications marked read.");
  };

  const handleMarkOneRead = async (id) => {
    const res = await fetch(`/api/growth-os/notifications${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (res.ok && data.notifications) setNotifications(data.notifications);
  };

  const handleInviteMember = async (payload) => {
    const res = await fetch(`/api/growth-os/team${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.member) {
      setTeamMembers((prev) => [...prev, data.member]);
      showToast("Team member invited!");
    }
  };

  const handleRemoveMember = async (id) => {
    await fetch(`/api/growth-os/team?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));
    showToast("Member removed.");
  };

  const handleToggleIntegration = async (provider, status) => {
    const res = await fetch(`/api/growth-os/integrations${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, status }),
    });
    const data = await res.json();
    if (res.ok && data.integration) {
      setDbIntegrations((prev) => {
        const exists = prev.some((i) => i.provider === provider);
        return exists ? prev.map((i) => (i.provider === provider ? data.integration : i)) : [...prev, data.integration];
      });
      showToast(`${provider} -> ${data.integration.status}`);
    }
  };

  const handleSelectPlan = async (planName, billingCycle) => {
    const res = await fetch(`/api/growth-os/integrations${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_plan", planName, billingCycle }),
    });
    const data = await res.json();
    if (res.ok && data.workspace) {
      setActiveWorkspace(data.workspace);
      showToast(data.message || `Updated plan to ${planName}!`);
    }
  };

  const refreshWorkforce = async (bizIdOverride) => {
    try {
      const res = await fetch(`/api/growth-os/workforce${bParam(bizIdOverride || activeWorkspaceId)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success) setWorkforceData(data);
      }
    } catch (e) {
      console.warn("Failed refreshing workforce:", e);
    }
  };

  const handleOrchestrateWorkforce = async (instruction) => {
    const res = await fetch(`/api/growth-os/workforce${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "orchestrate", instruction }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      await refreshWorkforce();
      showToast(`AI Manager delegated ${data.tasks?.length || 0} specialist tasks!`);
      return data;
    }
    showToast(data.error || "Orchestration failed.");
    return data;
  };

  const handleCreateAiEmployee = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create_employee", ...payload }),
    });
    const data = await res.json();
    if (res.ok && data.employee) {
      await refreshWorkforce();
      showToast(`Onboarded AI Employee: ${data.employee.name}!`);
    } else {
      showToast(data.error || "Failed hiring custom employee.");
    }
  };

  const handleUpdateAiEmployee = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.employee) {
      await refreshWorkforce();
    } else {
      showToast(data.error || "Failed updating AI employee.");
    }
  };

  const handleCreateAiTask = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/tasks${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.task) {
      await refreshWorkforce();
      showToast(`Task "${data.task.title}" -> ${data.task.status}`);
    } else {
      showToast(data.error || "Failed creating AI task.");
    }
  };

  const handleExecuteOrUpdateAiTask = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/tasks${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.task) {
      await refreshWorkforce();
      showToast(`Task updated (${data.task.status}).`);
    } else {
      showToast(data.error || "Failed updating AI task.");
    }
  };

  const handleDeleteAiTask = async (id) => {
    const res = await fetch(
      `/api/growth-os/workforce/tasks?id=${encodeURIComponent(id)}&businessId=${encodeURIComponent(activeWorkspaceId || "")}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      await refreshWorkforce();
      showToast("AI Task removed.");
    }
  };

  const handleApprovalDecision = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/approvals${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.approval) {
      await refreshWorkforce();
      await refreshAllData();
      showToast(`Action ${data.approval.status}.`);
    } else {
      showToast(data.error || "Approval update failed.");
    }
  };

  const handleUpdateApprovalPolicies = async (rules) => {
    const res = await fetch(`/api/growth-os/workforce/approvals${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rules }),
    });
    if (res.ok) {
      await refreshWorkforce();
      showToast("Approval governance policies saved.");
    }
  };

  const handleAddMemory = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/memory${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await refreshWorkforce();
      showToast("Added to Shared Business Memory.");
    }
  };

  const handleUpdateMemory = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/memory${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await refreshWorkforce();
      showToast("Business Memory updated.");
    }
  };

  const handleDeleteMemory = async (id) => {
    const res = await fetch(`/api/growth-os/workforce/memory?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      await refreshWorkforce();
      showToast("Memory entry deleted.");
    }
  };

  const handleSaveProviderConfig = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/providers${bParam()}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      await refreshWorkforce();
      showToast(data.message || "AI provider configuration saved securely.");
    } else {
      showToast(data.error || "Failed saving AI provider configuration.");
    }
  };

  const handleEvaluateModels = async (payload) => {
    const res = await fetch(`/api/growth-os/workforce/providers${bParam()}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      await refreshWorkforce();
      showToast("Live model evaluation complete!");
      return data;
    }
    showToast(data.error || "Model evaluation failed.");
    return null;
  };

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const syncRes = await fetch(`/api/growth-os/integrations/google/sync${bParam()}`, { method: "POST" });
      const syncData = await syncRes.json();
      await refreshAllData();
      showToast(syncData.message || "Google Business Profile telemetry synced!");
    } catch (e) {
      showToast("Sync attempted.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleConnectGoogleSuccess = async (googleData) => {
    if (currentBusiness) {
      await handleSaveBusiness({
        id: currentBusiness.id,
        name: googleData.name || currentBusiness.name,
        category: googleData.category || currentBusiness.category,
        address: googleData.address || currentBusiness.address,
        city: googleData.city || currentBusiness.city,
        phone: googleData.phone || currentBusiness.phone,
        website: googleData.website || currentBusiness.website,
        googleConnected: true,
        googlePlaceId: googleData.placeId || currentBusiness.googlePlaceId,
        googleMapsUrl: googleData.mapsUrl || currentBusiness.googleMapsUrl,
      });
      await refreshAllData(currentBusiness.id);
    }
    showToast(`Google Business Profile verified & connected!`);
  };

  const handleDisconnectGoogle = async () => {
    if (!currentBusiness) return;
    await handleSaveBusiness({ id: currentBusiness.id, googleConnected: false, googlePlaceId: "" });
    showToast("Google Business Profile disconnected.");
  };

  const unansweredReviewsCount = reviews.filter((r) => r.status === "UNANSWERED" || !r.response).length;
  const unreadNotificationsCount = notifications.filter((n) => n.unread).length;
  const pendingApprovalsCount = (workforceData?.approvals || []).filter((a) => a.status === "Pending Approval").length;

  const searchMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const navHits = ALL_NAV_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q))
      .slice(0, 5)
      .map((i) => ({ type: "Module", label: i.label, nav: i.id }));
    const leadHits = leads
      .filter((l) => l.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((l) => ({ type: "Lead", label: `${l.name} (${l.stage})`, nav: "leads" }));
    return [...navHits, ...leadHits];
  }, [globalSearch, leads]);

  const ToastNotification = toast && (
    <div className="fixed bottom-20 md:bottom-6 right-5 z-[60] bg-[#0B2545] text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xl flex items-center gap-2 border border-white/15 gos-view-animate max-w-[calc(100vw-2.5rem)]">
      <Sparkles className="w-4 h-4 text-[#0097B2] shrink-0" />
      <span className="truncate">{toast}</span>
    </div>
  );

  // Loading gate while verifying JWT cookie against server
  if (isCheckingAuth) {
    return (
      <div className="gos-shell min-h-screen flex items-center justify-center bg-[#F5F9FB]">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0097B2] flex items-center justify-center text-white font-bold text-sm">
            SM
          </div>
          <div className="text-xs font-semibold text-[#718096]">Verifying authenticated session...</div>
        </div>
      </div>
    );
  }

  // 1. UNAUTHENTICATED GATE: STRICTLY LANDING OVERVIEW OR REAL LOGIN / REGISTER (ZERO DEMO BYPASS)
  if (!currentUser) {
    if (viewMode === "auth") {
      return (
        <>
          {ToastNotification}
          <AuthScreen
            initialMode={authInitialMode}
            onLoginSuccess={handleLoginSuccess}
            onBackToLanding={() => setViewMode("landing")}
          />
        </>
      );
    }

    return (
      <div className="min-h-screen w-full selection:bg-[#0097B2] selection:text-white">
        {ToastNotification}
        <PublicLanding
          onOpenAuth={(mode = "login") => {
            setAuthInitialMode(mode);
            setViewMode("auth");
          }}
        />
      </div>
    );
  }

  // 2. MANDATORY BUSINESS ONBOARDING GATE
  if (!hasCompletedProfile || viewMode === "onboarding") {
    return (
      <>
        {ToastNotification}
        <OnboardingFlow
          currentUser={currentUser}
          onComplete={handleProfileComplete}
          onCancel={hasCompletedProfile ? () => setViewMode("app") : undefined}
        />
      </>
    );
  }

  // 3. AUTHENTICATED LIVE SAAS WORKSPACE
  return (
    <div className="gos-shell min-h-screen w-full bg-[#F5F9FB] text-[#172B3A] flex overflow-hidden selection:bg-[#0097B2] selection:text-white">
      {ToastNotification}

      <GrowthOSSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        business={currentBusiness}
        workspaces={workspaces}
        activeWorkspaceId={activeWorkspaceId}
        onSwitchWorkspace={handleSwitchBusiness}
        onOpenAddBusiness={() => setViewMode("onboarding")}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
        auditScore={auditScore}
        unansweredReviewsCount={unansweredReviewsCount}
        unreadNotificationsCount={unreadNotificationsCount}
        pendingApprovalsCount={pendingApprovalsCount}
      />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto gos-scrollbar">
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5EDF1] px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 flex-1 max-w-md relative">
            <div className="md:hidden w-8 h-8 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0097B2] flex items-center justify-center text-white font-bold text-xs shrink-0">
              SM
            </div>
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#718096] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search modules or live CRM leads..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[#E5EDF1] bg-[#F5F9FB] focus:outline-none focus:border-[#0097B2] focus:bg-white text-[#172B3A]"
              />
              {searchMatches.length > 0 && (
                <div className="absolute left-0 right-0 top-9 bg-white border border-[#E5EDF1] rounded-xl shadow-xl p-1.5 z-50 space-y-0.5">
                  {searchMatches.map((m, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveTab(m.nav);
                        setGlobalSearch("");
                      }}
                      className="w-full px-3 py-1.5 rounded-lg hover:bg-[#E6F6F9] text-left flex items-center justify-between text-xs cursor-pointer"
                    >
                      <span className="font-medium text-[#0B2545]">{m.label}</span>
                      <span className="text-[10px] font-semibold text-[#0097B2]">{m.type}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSync}
              disabled={isSyncing}
              className="hidden sm:inline-flex px-3 py-1.5 rounded-xl bg-[#F5F9FB] hover:bg-[#E6F6F9] border border-[#E5EDF1] text-xs font-semibold text-[#0B2545] items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#0097B2] ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Sync GBP"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAiDrawerOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-[#E6F6F9] hover:bg-[#0097B2] text-[#0097B2] hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("notifications")}
              className="relative p-2 rounded-xl border border-[#E5EDF1] hover:bg-[#F5F9FB] text-[#0B2545] cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#DC5656] text-white text-[9px] font-bold flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("help")}
              className="hidden lg:inline-flex p-2 rounded-xl border border-[#E5EDF1] hover:bg-[#F5F9FB] text-[#718096] cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileMenuOpen((o) => !o)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl border border-[#E5EDF1] hover:bg-[#F5F9FB] cursor-pointer"
              >
                <div className="w-7 h-7 rounded-lg bg-[#0B2545] text-white text-xs font-bold flex items-center justify-center">
                  {(currentUser?.name || "U").slice(0, 1).toUpperCase()}
                </div>
                <span className="hidden xl:inline text-xs font-semibold text-[#0B2545] max-w-[110px] truncate">
                  {currentUser?.name}
                </span>
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 top-11 w-56 bg-white border border-[#E5EDF1] rounded-xl shadow-xl p-1.5 z-50 text-xs space-y-0.5">
                  <div className="px-3 py-2 border-b border-[#E5EDF1]">
                    <div className="font-bold text-[#0B2545] truncate">{currentUser?.name}</div>
                    <div className="text-[11px] text-[#718096] truncate">{currentUser?.email}</div>
                  </div>
                  <button type="button" onClick={() => { setIsProfileMenuOpen(false); setActiveTab("ai-workforce"); }} className="w-full px-3 py-2 rounded-lg hover:bg-[#F5F9FB] text-left text-[#172B3A] cursor-pointer">
                    AI Workforce™ Hub (14+ Team)
                  </button>
                  <button type="button" onClick={() => { setIsProfileMenuOpen(false); setActiveTab("settings"); }} className="w-full px-3 py-2 rounded-lg hover:bg-[#F5F9FB] text-left text-[#172B3A] cursor-pointer">
                    Workspace Settings
                  </button>
                  <button type="button" onClick={() => { setIsProfileMenuOpen(false); setViewMode("onboarding"); }} className="w-full px-3 py-2 rounded-lg hover:bg-[#F5F9FB] text-left text-[#172B3A] cursor-pointer">
                    Add New Business Profile
                  </button>
                  <div className="pt-1 border-t border-[#E5EDF1]">
                    <button type="button" onClick={handleSignOut} className="w-full px-3 py-2 rounded-lg hover:bg-[#FCEEEE] text-left text-[#DC5656] font-semibold flex items-center gap-1.5 cursor-pointer">
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <TabErrorBoundary>
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-10">
            {activeTab === "dashboard" && (
              <DashboardTab
                business={currentBusiness}
                kpi={kpi}
                auditScore={auditScore}
                opportunities={opportunities}
                leads={leads}
                campaigns={campaigns}
                reviews={reviews}
                metricsSnapshot={metricsSnapshot}
                overviewAgent={getAgent("overview")}
                onRunAgent={handleRunAgent}
                onSaveMetricsSnapshot={handleSaveMetricsSnapshot}
                onApplyOpportunity={(opp) => setActiveTab(opp.actionTab || "growth-score")}
                onNavigateTab={setActiveTab}
                onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
                visibleKpis={visibleKpis}
                onUpdateVisibleKpis={setVisibleKpis}
                currency={currency}
                showToast={showToast}
              />
            )}

            {activeTab === "my-business" && (
              <MyBusinessView
                business={currentBusiness}
                seoAgent={getAgent("growth_seo")}
                onRunAgent={handleRunAgent}
                onSaveBusiness={handleSaveBusiness}
                showToast={showToast}
              />
            )}

            {activeTab === "growth-score" && (
              <GrowthScoreView
                business={currentBusiness}
                auditScore={auditScore}
                auditCategories={auditCategories}
                auditFactors={auditFactors}
                seoAgent={getAgent("growth_seo")}
                onRunAgent={handleRunAgent}
                onRunLiveAudit={handleRunLiveAudit}
                onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "ai-advisor" && (
              <AiAdvisorFullView business={currentBusiness} auditScore={auditScore} />
            )}

            {activeTab === "ai-marketing" && (
              <AiMarketingStudioView
                business={currentBusiness}
                marketingAgent={getAgent("marketing_social")}
                onRunAgent={handleRunAgent}
                onSavePostToDb={handleSavePostToDb}
                showToast={showToast}
              />
            )}

            {activeTab === "social-media" && (
              <SocialMediaView
                posts={posts}
                marketingAgent={getAgent("marketing_social")}
                onRunAgent={handleRunAgent}
                onUpdatePostStatus={handleUpdatePostStatus}
                onDeletePost={handleDeletePost}
                onSavePostToDb={handleSavePostToDb}
              />
            )}

            {activeTab === "seo-local" && (
              <SeoLocalView
                keywords={keywords}
                seoAgent={getAgent("growth_seo")}
                onRunAgent={handleRunAgent}
                onAddKeyword={handleAddKeyword}
                onDeleteKeyword={handleDeleteKeyword}
              />
            )}

            {activeTab === "competitors" && (
              <CompetitorsView
                business={currentBusiness}
                competitors={competitors}
                seoAgent={getAgent("growth_seo")}
                onRunAgent={handleRunAgent}
                onAddCompetitor={handleAddCompetitor}
                onDeleteCompetitor={handleDeleteCompetitor}
              />
            )}

            {(activeTab === "advertising" || activeTab === "campaigns") && (
              <AdvertisingView
                campaigns={campaigns}
                marketingAgent={getAgent("marketing_social")}
                onRunAgent={handleRunAgent}
                onCreateCampaign={handleCreateCampaign}
                onToggleCampaign={handleToggleCampaign}
                onDeleteCampaign={handleDeleteCampaign}
                currency={currency}
              />
            )}

            {activeTab === "website-analyzer" && (
              <WebsiteAnalyzerView
                business={currentBusiness}
                latestScan={latestWebsiteScan}
                seoAgent={getAgent("growth_seo")}
                onRunAgent={handleRunAgent}
                onScanWebsite={handleScanWebsite}
              />
            )}

            {activeTab === "leads" && (
              <LeadsAndContactsView
                isContacts={false}
                leads={leads}
                salesAgent={getAgent("sales_crm")}
                onRunAgent={handleRunAgent}
                onAddLead={handleAddLead}
                onImportLeadsCsv={handleImportLeadsCsv}
                onAdvanceLead={handleAdvanceLead}
                onDeleteLead={handleDeleteLead}
                currency={currency}
                showToast={showToast}
              />
            )}

            {activeTab === "contacts" && (
              <LeadsAndContactsView
                isContacts={true}
                leads={leads}
                salesAgent={getAgent("sales_crm")}
                onRunAgent={handleRunAgent}
                onAddLead={handleAddLead}
                onImportLeadsCsv={handleImportLeadsCsv}
                onAdvanceLead={handleAdvanceLead}
                onDeleteLead={handleDeleteLead}
                currency={currency}
                showToast={showToast}
              />
            )}

            {activeTab === "crm-pipeline" && (
              <CrmPipelineView
                leads={leads}
                salesAgent={getAgent("sales_crm")}
                onRunAgent={handleRunAgent}
                onAdvanceLead={handleAdvanceLead}
                onAddLead={handleAddLead}
                onGenerateLeadFollowUp={handleGenerateLeadFollowUp}
                currency={currency}
              />
            )}

            {activeTab === "whatsapp" && (
              <WhatsAppAutomationView
                business={currentBusiness}
                flows={whatsappFlows}
                salesAgent={getAgent("sales_crm")}
                onRunAgent={handleRunAgent}
                onToggleFlow={handleToggleWhatsAppFlow}
                onSendWhatsAppTest={handleSendWhatsAppTest}
              />
            )}

            {(activeTab === "gbp" || activeTab === "feedback" || activeTab === "reputation") && (
              <ReputationAndGbpView
                mode={activeTab}
                business={currentBusiness}
                reviews={reviews}
                feedbacks={feedbacks}
                reputationAgent={getAgent("reputation_gbp")}
                onRunAgent={handleRunAgent}
                onPublishReply={handlePublishReply}
                onAddReview={handleAddReview}
                onDeleteReview={handleDeleteReview}
                onAddFeedback={handleAddFeedback}
                onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
                showToast={showToast}
              />
            )}

            {activeTab === "automation-center" && (
              <AutomationCenterView
                rules={automations}
                automationAgent={getAgent("automation_ops")}
                onRunAgent={handleRunAgent}
                onToggleRule={handleToggleAutomationRule}
                onExecuteRule={handleExecuteAutomationRule}
                onCreateRule={handleCreateAutomationRule}
              />
            )}

            {activeTab === "ai-agents" && (
              <AiAgentsView
                agents={aiEmployees}
                agentRuns={agentRuns}
                onRunAgent={handleRunAgent}
                onRunAllAgents={handleRunAllAgents}
                onUpdateAgent={handleUpdateAgent}
              />
            )}

            {activeTab === "ai-workforce" && (
              <AiWorkforceDashboardView
                workforce={workforceData}
                business={currentBusiness}
                onOrchestrate={handleOrchestrateWorkforce}
                onRefresh={() => refreshWorkforce()}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "ai-employees" && (
              <AiEmployeesDirectoryView
                workforce={workforceData}
                onCreateEmployee={handleCreateAiEmployee}
                onUpdateEmployee={handleUpdateAiEmployee}
                onAssignTask={handleCreateAiTask}
                showToast={showToast}
              />
            )}

            {activeTab === "ai-tasks" && (
              <AiTasksBoardView
                workforce={workforceData}
                onCreateTask={handleCreateAiTask}
                onExecuteOrUpdateTask={handleExecuteOrUpdateAiTask}
                onDeleteTask={handleDeleteAiTask}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "ai-approvals" && (
              <HumanApprovalsView
                workforce={workforceData}
                onDecision={handleApprovalDecision}
                onUpdatePolicies={handleUpdateApprovalPolicies}
              />
            )}

            {activeTab === "ai-memory" && (
              <SharedBusinessMemoryView
                workforce={workforceData}
                onAddMemory={handleAddMemory}
                onUpdateMemory={handleUpdateMemory}
                onDeleteMemory={handleDeleteMemory}
              />
            )}

            {activeTab === "ai-providers" && (
              <AiProvidersSettingsView
                workforce={workforceData}
                onSaveProviderConfig={handleSaveProviderConfig}
                onEvaluateModels={handleEvaluateModels}
              />
            )}

            {activeTab === "workflow-builder" && (
              <WorkflowBuilderView
                workflow={workflows[0]}
                automationAgent={getAgent("automation_ops")}
                onRunAgent={handleRunAgent}
                onSaveWorkflowSteps={handleSaveWorkflowSteps}
                onExecuteWorkflow={handleExecuteWorkflow}
              />
            )}

            {activeTab === "notifications" && (
              <NotificationsView
                notifications={notifications}
                onMarkAllRead={handleMarkAllRead}
                onMarkOneRead={handleMarkOneRead}
                onNavigateTab={setActiveTab}
              />
            )}

            {(activeTab === "growth-analytics" ||
              activeTab === "marketing-analytics" ||
              activeTab === "sales-analytics" ||
              activeTab === "reports") && (
              <AnalyticsAndReportsView
                mode={activeTab}
                business={currentBusiness}
                leads={leads}
                campaigns={campaigns}
                metricsSnapshot={metricsSnapshot}
                biAgent={getAgent("intelligence_bi")}
                onRunAgent={handleRunAgent}
                currency={currency}
                showToast={showToast}
              />
            )}

            {activeTab === "team" && (
              <TeamView
                team={teamMembers}
                onInviteMember={handleInviteMember}
                onRemoveMember={handleRemoveMember}
              />
            )}

            {activeTab === "integrations" && (
              <IntegrationsView
                business={currentBusiness}
                dbIntegrations={dbIntegrations}
                onToggleIntegration={handleToggleIntegration}
                onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
              />
            )}

            {activeTab === "billing" && (
              <BillingView workspace={activeWorkspace} onSelectPlan={handleSelectPlan} />
            )}

            {activeTab === "settings" && (
              <SettingsTab
                business={currentBusiness}
                currentUser={currentUser}
                onSignOut={handleSignOut}
                currency={currency}
                setCurrency={setCurrency}
                onDisconnectGoogle={handleDisconnectGoogle}
                onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
                onUpdateBusiness={handleSaveBusiness}
                onOpenOnboarding={() => setViewMode("onboarding")}
              />
            )}

            {activeTab === "help" && <HelpSupportView onNavigateTab={setActiveTab} />}

            {activeTab === "admin" && currentUser?.role === "ADMIN" && (
              <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 text-slate-100">
                <AdminTab
                  workspaces={workspaces}
                  activeWorkspaceId={activeWorkspaceId}
                  onSwitchWorkspace={handleSwitchBusiness}
                  onAddWorkspace={() => setViewMode("onboarding")}
                  onUpdateWorkspace={handleSaveBusiness}
                  onDeleteWorkspace={() => {}}
                  currentUser={currentUser}
                  currentBusiness={currentBusiness}
                  kpi={kpi}
                  onUpdateKpi={(newKpis) => setKpi((prev) => ({ ...prev, ...newKpis }))}
                  auditScore={auditScore}
                  onUpdateScore={(s) => setAuditScore(parseInt(s, 10))}
                  onAddReview={handleAddReview}
                  showToast={showToast}
                />
              </div>
            )}
          </main>
        </TabErrorBoundary>

        <GrowthOSMobileNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unansweredCount={unansweredReviewsCount}
          onOpenConnectGoogle={() => setIsConnectGoogleOpen(true)}
          isGoogleConnected={currentBusiness?.googleConnected}
          onOpenAiDrawer={() => setIsAiDrawerOpen(true)}
        />
      </div>

      <AiAdvisorDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        workspace={currentBusiness}
        kpi={kpi}
        auditScore={auditScore}
        currency={currency}
        onNavigateTab={setActiveTab}
      />

      <ConnectGoogleModal
        isOpen={isConnectGoogleOpen}
        onClose={() => setIsConnectGoogleOpen(false)}
        business={currentBusiness}
        currentUser={currentUser}
        onConnectSuccess={handleConnectGoogleSuccess}
      />
    </div>
  );
}
