"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { AnimatedDashboard } from "../../components/smn/AnimatedDashboards";
import { SmnIcon } from "../../components/smn/SmnIcons";
import {
  FaqAccordion,
  FlowChips,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import LivingBackground from "../../components/smn/LivingBackground";
import Footer from "../../components/Footer";
import {
  BRAND,
  GROWTH_OS_FEATURES,
  GROWTH_OS_WORKFLOW,
} from "../../lib/smnData";

const OS_FAQS = [
  {
    q: "Is an account required before opening Growth OS?",
    a: "Yes. Every Growth OS workspace, AI Employee, CRM pipeline, and Google Business Profile integration is private and authenticated. Sign in or create an account to access your live workspace.",
  },
  {
    q: "Is Growth OS separate from SM NextGen's consulting & agency services?",
    a: "Yes. Growth Services covers our strategy, marketing, conversion engineering, and automation engagements. Growth OS is our separate proprietary SaaS platform with section-wise AI Employees, live website audits, CRM, and GBP management.",
  },
  {
    q: "How do the AI Employees work across sections?",
    a: "Inside your signed-in workspace, each department (Overview, Local SEO & Audits, Marketing Studio, CRM & WhatsApp, Reputation & Reviews, Automation Workflows, and Business Intelligence) has a dedicated AI agent powered by live workspace telemetry.",
  },
];

export default function PublicLanding({ onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="smn-site smn-shell min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <LivingBackground />

      {/* Product Navigation Bar */}
      <nav className="smn-nav" aria-label="Growth OS navigation">
        <div className="smn-bar smn-glass">
          <Link href="/" className="smn-brand" aria-label="SM NextGen Home">
            <img src="/images/logo.png" alt="SM NextGen" width={42} height={42} />
            <span className="smn-brand-text">
              SM NextGen
              <small>Growth OS · v1.0 Product</small>
            </span>
          </Link>

          <div className="smn-links">
            <Link href="/">Website Home</Link>
            <Link href="/capabilities">Capabilities</Link>
            <Link href="/how-we-grow">How We Grow</Link>
            <Link href="/our-work">Our Work</Link>
            <Link href="/contact">Let&apos;s Talk</Link>
          </div>

          <div className="smn-rt">
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="smn-btn smn-b2 smn-mini"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className="smn-btn smn-b1 smn-mini"
            >
              Create Account
            </button>
            <button
              type="button"
              className="smn-mb"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="smn-menu smn-glass open">
            <Link href="/">Website Home</Link>
            <Link href="/capabilities">Capabilities</Link>
            <Link href="/how-we-grow">How We Grow</Link>
            <Link href="/contact">Let&apos;s Talk</Link>
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="smn-btn smn-b2 mt-2"
            >
              Sign In to Growth OS
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className="smn-btn smn-b1 mt-2"
            >
              Create Workspace Account
            </button>
          </div>
        )}
      </nav>

      <main id="main" className="relative z-[1]">
        {/* Product Hero */}
        <PageHero
          breadcrumbs={[
            { label: "Growth OS Product" },
          ]}
          eyebrow="Authenticated SaaS Platform · v1.0"
          title="Smarter Business Growth Starts With Better Systems."
          lead="SM NextGen Growth OS unifies AI Employees across every department, Google Business Profile audits, live website diagnostics, CRM pipelines, and WhatsApp automation inside your authenticated workspace."
          actions={
            <>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="smn-btn smn-b1"
              >
                <Lock className="w-4 h-4 mr-1.5 inline" />
                Sign In to Open Growth OS
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="smn-btn smn-b2"
              >
                Create Business Account
              </button>
            </>
          }
          trio={[
            "Real Sign-In Required for Workspace Access",
            "7 Section-Wise Live AI Employees",
            "Persistent Database & Google OAuth Sync",
          ]}
        />

        {/* Problem Being Solved + Workflow */}
        <Section
          title="Business Growth Operating System"
          lead="Connect your business workspace to activate live telemetry, AI Employees, and automated growth execution."
        >
          <FlowChips items={GROWTH_OS_WORKFLOW} />

          <AnimatedDashboard
            type="growth-os"
            note="Product interface preview. Sign in or create a verified workspace account to access real Growth OS tools."
          />
        </Section>

        {/* Feature Availability Matrix */}
        <Section
          title="Platform Modules"
          lead="Every workspace module connects to your live database, Google Business Profile telemetry, and Gemini AI agents after sign-in."
        >
          <div className="smn-g3">
            {GROWTH_OS_FEATURES.map((feat) => {
              const badgeClass =
                feat.status === "Available"
                  ? "smn-st ok"
                  : feat.status === "In Development"
                  ? "smn-st"
                  : "smn-st p";
              return (
                <GlassCard
                  key={feat.title}
                  iconKey={feat.iconKey}
                  title={feat.title}
                  description={feat.desc}
                  extra={
                    <span className={`${badgeClass} mt-3 inline-block`}>
                      {feat.status}
                    </span>
                  }
                />
              );
            })}
          </div>

          <p className="smn-stmt smn-rv">
            Authenticated access only. Your business metrics, CRM leads, audits, and AI workflows remain isolated inside your signed-in workspace.
          </p>
        </Section>

        <FaqAccordion faqs={OS_FAQS} />

        {/* Product Final CTA */}
        <section className="smn-sec">
          <div className="smn-wrap">
            <div className="smn-final smn-glass smn-rv">
              <span className="smn-wm" aria-hidden="true">
                <SmnIcon name="bolt" />
              </span>
              <div className="smn-ic" style={{ marginBottom: 18 }}>
                <SmnIcon name="bolt" />
              </div>
              <h2>Sign In or Create Your Growth OS Workspace.</h2>
              <p className="smn-l">
                Access live AI Employees, real-time website & SEO diagnostics, CRM revenue pipeline, and Google Business Profile management behind verified account login.
              </p>
              <div className="smn-cta" style={{ marginTop: 0 }}>
                <button
                  type="button"
                  onClick={() => onOpenAuth("login")}
                  className="smn-btn smn-b1"
                >
                  Sign In to Growth OS
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth("signup")}
                  className="smn-btn smn-b2"
                >
                  Create Workspace Account
                </button>
                <PillButton href={BRAND.whatsappUrl} variant="secondary" external>
                  WhatsApp Support
                </PillButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
