"use client";

import React, { useState } from "react";
import Link from "next/link";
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
    q: "Is Growth OS separate from SM NextGen's consulting & agency services?",
    a: "Yes. Growth Services covers our strategy, marketing, conversion engineering, and automation engagements. Growth OS is our separate proprietary SaaS product initially focused on Google Business Profile visibility workflows.",
  },
  {
    q: "Which Growth OS features are operational vs still in development?",
    a: "Google Business Profile audits, business profile insights, Growth Score & recommendations, review management, and AI-assisted review reply drafting are operational. Growth Action Tracking is currently in development, and multi-location rollups / scheduled post calendars are planned.",
  },
  {
    q: "Do I have to connect a Google account just to explore the interface?",
    a: "No. You can launch our interactive demo workspace immediately without signing up, or sign in to connect an authorized business profile via Google OAuth.",
  },
];

export default function PublicLanding({ onOpenAuth, onLaunchDemo }) {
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
              onClick={onLaunchDemo}
              className="smn-btn smn-b1 smn-mini"
            >
              Launch Demo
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
              Sign In
            </button>
            <button
              type="button"
              onClick={onLaunchDemo}
              className="smn-btn smn-b1 mt-2"
            >
              Open Interactive Demo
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
          eyebrow="Separate Software Product · v1.0"
          title="Smarter Business Growth Starts With Better Systems."
          lead="SM NextGen Growth OS is our evolving SaaS platform designed to help businesses understand local growth opportunities, organize profile workflows, and act clearly, starting with Google Business Profile Growth."
          actions={
            <>
              <button
                type="button"
                onClick={onLaunchDemo}
                className="smn-btn smn-b1"
              >
                Open Interactive Demo
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="smn-btn smn-b2"
              >
                Sign In / Connect Workspace
              </button>
            </>
          }
          trio={[
            "Initial Focus: Google Business Profile Growth",
            "Separate From Growth Services",
            "Transparent Feature Status",
          ]}
        />

        {/* Problem Being Solved + Workflow */}
        <Section
          title="Google Business Profile Growth Engine"
          lead="Unify profile completeness, reviews, and local actions in one clear score engine."
        >
          <FlowChips items={GROWTH_OS_WORKFLOW} />

          <AnimatedDashboard
            type="growth-os"
            note="Illustrative diagnostic score model. Sign in or launch the interactive workspace to view real connected Google Business Profile telemetry."
          />
        </Section>

        {/* Feature Availability Matrix: Available vs In Development vs Planned */}
        <Section
          title="Feature Availability"
          lead="Clear distinction between live capabilities today, modules under active development, and planned roadmap items."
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
            Built by SM NextGen. Designed to make local visibility easier to evaluate and manage—without claiming unfinished capabilities as live.
          </p>
        </Section>

        {/* Intended Users */}
        <Section
          title="Intended Users"
          lead="Built for teams and businesses that depend on local discovery and customer trust on Google Search & Maps."
        >
          <div className="smn-g3">
            <GlassCard
              iconKey="building"
              title="Local & Regional Service Businesses"
              description="Clinics, hospitality properties, financial consultants, and retail storefronts improving Maps completeness and review response habits."
            />
            <GlassCard
              iconKey="users"
              title="SME Marketing Owners"
              description="Business owners who want one clear 24-point audit score instead of guessing why competitors outrank them."
            />
            <GlassCard
              iconKey="layers"
              title="Growth Advisory Clients"
              description="Used cleanly alongside SM NextGen’s broader Growth Services when local search is a core acquisition channel."
            />
          </div>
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
              <h2>Try Growth OS or Request Early Workspace Access.</h2>
              <p className="smn-l">
                Explore the live interactive demo immediately, sign in to connect your Google Business Profile, or message our team to onboard your locations.
              </p>
              <div className="smn-cta" style={{ marginTop: 0 }}>
                <button
                  type="button"
                  onClick={onLaunchDemo}
                  className="smn-btn smn-b1"
                >
                  Launch Interactive Demo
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
