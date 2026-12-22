"use client";

import React, { useState } from "react";
import {
  Lock,
  Mail,
  Building,
  User,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MapPin,
  Briefcase,
  Key,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { storageService } from "../lib/supabaseClient";

export default function AuthScreen({ onLoginSuccess, onBackToLanding, initialMode = "login" }) {
  const [authMode, setAuthMode] = useState(initialMode === "signup" ? "signup" : "login"); // "login" | "signup" | "forgot"

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [fullName, setFullName] = useState("");
  const [bizName, setBizName] = useState("");
  const [bizCategory, setBizCategory] = useState("Marketing agency");
  const [bizCity, setBizCity] = useState("Udaipur, Rajasthan");
  const [bizPhone, setBizPhone] = useState("+91 88243 25438");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetStep, setResetStep] = useState(1);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!loginEmail || !loginPassword) {
      setErrorMsg("Please enter both your email address and password.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/growth-os/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail.trim().toLowerCase(), password: loginPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        storageService.saveSession(data.user);
        if (data.workspace?.id) storageService.setActiveWorkspaceId(data.workspace.id);
        onLoginSuccess(data.user, data.workspace, data.hasCompletedProfile, `Welcome back, ${data.user.name}!`);
      } else {
        setErrorMsg(data.error || "Authentication failed. Please verify credentials.");
      }
    } catch (err) {
      setErrorMsg("Network error: Could not reach authentication server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!fullName.trim() || !bizName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setErrorMsg("Please fill in all required fields to register your business workspace.");
      return;
    }
    if (signupPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/growth-os/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          email: signupEmail.trim().toLowerCase(),
          password: signupPassword,
          businessName: bizName.trim(),
          category: bizCategory,
          city: bizCity.trim(),
          phone: bizPhone.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        storageService.saveSession(data.user);
        if (data.workspace?.id) storageService.setActiveWorkspaceId(data.workspace.id);
        onLoginSuccess(data.user, data.workspace, false, `Account created! Welcome to SM NextGen Growth OS, ${data.user.name}.`);
      } else {
        setErrorMsg(data.error || "Failed to create account.");
      }
    } catch (err) {
      setErrorMsg("Network error during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!resetEmail.trim()) {
      setErrorMsg("Please enter your account email address.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/growth-os/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail.trim().toLowerCase() }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccessMsg(data.message || `A verification code was sent to ${resetEmail}.`);
        setResetCode("");
        setResetStep(2);
      } else {
        setErrorMsg(data.error || "Could not process password reset request.");
      }
    } catch (err) {
      setErrorMsg("Network error: Failed to connect to password reset service.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteReset = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!resetCode.trim() || !newPassword.trim()) {
      setErrorMsg("Please enter the verification code and your new password.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters long.");
      return;
    }
    if (confirmNewPassword && newPassword !== confirmNewPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/growth-os/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: resetEmail.trim().toLowerCase(),
          token: resetCode.trim(),
          newPassword,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        storageService.saveSession(data.user);
        onLoginSuccess(data.user, null, data.user?.hasCompletedProfile, "Password reset successfully!");
      } else {
        setErrorMsg(data.error || "Failed to reset password.");
      }
    } catch (err) {
      setErrorMsg("Network error: Failed to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="gos-shell min-h-screen flex flex-col justify-between bg-[#F5F9FB] text-[#172B3A]">
      {/* Top Bar */}
      <header className="w-full bg-white border-b border-[#E5EDF1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0097B2] flex items-center justify-center shadow-xs">
              <span className="text-white font-heading font-extrabold text-sm">SM</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-heading font-bold text-[#0B2545]">SM NextGen</div>
              <div className="text-[10px] font-semibold tracking-wider uppercase text-[#0097B2]">Growth OS™</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {onBackToLanding && (
              <button
                type="button"
                onClick={onBackToLanding}
                className="text-xs font-semibold text-[#718096] hover:text-[#0B2545] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Product Overview</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Card */}
      <main className="w-full max-w-lg mx-auto px-4 py-10">
        <div className="gos-card p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1">
            <span className="gos-eyebrow text-[11px] font-semibold uppercase text-[#0097B2]">Client Portal</span>
            <h1 className="text-2xl font-bold text-[#0B2545]">
              {authMode === "login" && "Sign in to Growth OS™"}
              {authMode === "signup" && "Create Business Workspace"}
              {authMode === "forgot" && "Reset Account Password"}
            </h1>
            <p className="text-xs text-[#718096]">
              {authMode === "login" && "Access your business workspaces, AI Advisor, CRM, and Google Business Profile engine."}
              {authMode === "signup" && "Set up your workspace to audit local visibility and connect customer growth tools."}
              {authMode === "forgot" && "Enter your registered email to receive a 6-digit password reset code."}
            </p>
          </div>

          {authMode !== "forgot" && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F5F9FB] border border-[#E5EDF1] text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setAuthMode("login"); setErrorMsg(""); setSuccessMsg(""); }}
                className={`py-2 rounded-lg transition cursor-pointer ${
                  authMode === "login" ? "bg-white text-[#0B2545] shadow-2xs" : "text-[#718096]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode("signup"); setErrorMsg(""); setSuccessMsg(""); }}
                className={`py-2 rounded-lg transition cursor-pointer ${
                  authMode === "signup" ? "bg-white text-[#0B2545] shadow-2xs" : "text-[#718096]"
                }`}
              >
                Register Business
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-[#FCEEEE] border border-[#DC5656]/30 text-[#DC5656] text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-[#E9F8F1] border border-[#16A36A]/30 text-[#16A36A] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {authMode !== "forgot" && (
            <div className="space-y-3">
              <a
                href="/api/auth/google"
                className="w-full py-2.5 rounded-xl bg-white hover:bg-[#F5F9FB] border border-[#E5EDF1] text-[#0B2545] font-semibold text-xs flex items-center justify-center gap-2.5 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google OAuth 2.0</span>
              </a>

              <div className="flex items-center gap-3">
                <div className="h-px bg-[#E5EDF1] flex-1" />
                <span className="text-[11px] text-[#718096]">or sign in with email</span>
                <div className="h-px bg-[#E5EDF1] flex-1" />
              </div>
            </div>
          )}

          {authMode === "login" && (
            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-[#0B2545]">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("forgot");
                      setResetEmail(loginEmail);
                      setErrorMsg("");
                      setSuccessMsg("");
                    }}
                    className="text-[11px] text-[#0097B2] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1] focus:outline-none focus:border-[#0097B2]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Key className="w-4 h-4" />}
                <span>{isLoading ? "Verifying Session..." : "Sign In to Growth OS™"}</span>
              </button>
            </form>
          )}

          {authMode === "signup" && (
            <form onSubmit={handleSignUp} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                    <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Business Name *</label>
                  <div className="relative">
                    <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                    <input type="text" required value={bizName} onChange={(e) => setBizName(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Category</label>
                  <div className="relative">
                    <Briefcase className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                    <select value={bizCategory} onChange={(e) => setBizCategory(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white">
                      <option value="Marketing agency">Marketing agency</option>
                      <option value="Digital Marketing Agency">Digital Marketing Agency</option>
                      <option value="Software Company">Software Company</option>
                      <option value="Dental Clinic">Dental Clinic</option>
                      <option value="Restaurant & Cafe">Restaurant & Cafe</option>
                      <option value="Retail Store">Retail Store</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">City *</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                    <input type="text" required value={bizCity} onChange={(e) => setBizCity(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Phone / WhatsApp</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                  <input type="tel" value={bizPhone} onChange={(e) => setBizPhone(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Work Email *</label>
                  <input type="email" required value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Password *</label>
                  <input type="password" required value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} placeholder="Min. 6 chars" className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>

              <button type="submit" disabled={isLoading} className="w-full py-3 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold cursor-pointer disabled:opacity-50">
                {isLoading ? "Provisioning Workspace..." : "Create Account & Launch Workspace"}
              </button>
            </form>
          )}

          {authMode === "forgot" && (
            <div className="space-y-4 text-xs">
              {resetStep === 1 ? (
                <form onSubmit={handleRequestReset} className="space-y-4">
                  <div>
                    <label className="block font-semibold text-[#0B2545] mb-1">Registered Email</label>
                    <input type="email" required value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1]" />
                  </div>
                  <button type="submit" disabled={isLoading} className="w-full py-3 rounded-xl bg-[#0097B2] text-white font-semibold cursor-pointer">
                    {isLoading ? "Sending..." : "Send Password Reset Code"}
                  </button>
                  <button type="button" onClick={() => { setAuthMode("login"); setErrorMsg(""); }} className="text-[#718096] hover:text-[#0B2545] flex items-center gap-1 mx-auto cursor-pointer">
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
                  </button>
                </form>
              ) : (
                <form onSubmit={handleCompleteReset} className="space-y-3">
                  <div>
                    <label className="block font-semibold text-[#0B2545] mb-1">6-Digit Code *</label>
                    <input type="text" required value={resetCode} onChange={(e) => setResetCode(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#0B2545] mb-1">New Password *</label>
                      <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#0B2545] mb-1">Confirm *</label>
                      <input type="password" required value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                    </div>
                  </div>
                  <button type="submit" disabled={isLoading} className="w-full py-3 rounded-xl bg-[#16A36A] text-white font-semibold cursor-pointer">
                    {isLoading ? "Updating..." : "Verify Code & Reset Password"}
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="pt-3 border-t border-[#E5EDF1] flex items-center justify-between text-[11px] text-[#718096]">
            <span>Google Maps & Cloud API Ready</span>
            <span>+91 70735 38077</span>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-[#718096] border-t border-[#E5EDF1] bg-white">
        SM NextGen Growth OS™ — Business Growth Operating System
      </footer>
    </div>
  );
}
