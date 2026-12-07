"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import GrowthOSFloatingLauncher from "./GrowthOSFloatingLauncher";
import LivingBackground from "./smn/LivingBackground";

export default function AppLayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAppRoute = pathname?.startsWith("/growth-os");

  if (isAppRoute) {
    // Isolated Standalone SaaS Application Shell for /growth-os auth & dashboard
    // Public Growth OS product showcase inside PublicLanding preserves brand consistency
    return (
      <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col overflow-x-hidden">
        {children}
      </div>
    );
  }

  // Unified SM NextGen Website Layout (Living Background + Pill Nav + Centered Editorial Shell + Smoky Footer)
  return (
    <>
      <LivingBackground />
      <Header />
      <div className="smn-shell">
        {children}
        <Footer />
      </div>
      <GrowthOSFloatingLauncher />
    </>
  );
}
