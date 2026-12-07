import React from "react";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { BRAND } from "../../lib/smnData";

export const metadata = {
  title: "Founder & Team | SM NextGen",
  description:
    "How SM NextGen's cross-disciplinary leadership, strategy, marketing, engineering, and operations specialists collaborate under one accountable growth structure.",
  alternates: {
    canonical: "https://www.smnextgen.com/company/team",
  },
};

export default function CompanyTeamPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "Company", href: "/company/about" },
          { label: "Founder & Team" },
        ]}
        eyebrow="Leadership & Multidisciplinary Delivery"
        title="Cross-Disciplinary Capabilities Under Shared Accountability."
        lead={`Based in ${BRAND.location}, SM NextGen unites business strategy, demand generation, digital engineering, AI workflow design, and partner-backed operational support.`}
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Start a Conversation With Our Team
            </PillButton>
            <PillButton href="/company/philosophy" variant="secondary">
              Read Our Philosophy
            </PillButton>
          </>
        }
      />

      <Section
        title="How Our Team Works With Yours"
        lead="Rather than handing your business to disconnected account silos, every engagement aligns specialist disciplines around one shared roadmap."
      >
        <div className="smn-g3">
          <GlassCard
            iconKey="compass"
            badge="Discipline 01"
            title="Strategy &amp; Growth Architecture"
            description="Leads business discovery, bottleneck diagnostics, positioning clarity, and commercial prioritization."
          />
          <GlassCard
            iconKey="mega"
            badge="Discipline 02"
            title="Demand &amp; Brand Communication"
            description="Plans and executes SEO, performance media, visual storytelling, and customer acquisition campaigns."
          />
          <GlassCard
            iconKey="browser"
            badge="Discipline 03"
            title="Web Engineering &amp; Conversion"
            description="Builds responsive web platforms, landing funnels, and intuitive digital conversion experiences."
          />
          <GlassCard
            iconKey="cog"
            badge="Discipline 04"
            title="AI &amp; Workflow Automation"
            description="Designs WhatsApp intake systems, CRM integrations, and practical operational automations."
          />
          <GlassCard
            iconKey="chart"
            badge="Discipline 05"
            title="Analytics &amp; Decision Intelligence"
            description="Implements clean tracking, attribution hygiene, and clear executive visibility."
          />
          <GlassCard
            iconKey="shield"
            badge="Discipline 06"
            title="Qualified Operations Partners"
            description="Supports business setup, GST, accounting, and compliance through disclosed qualified professionals and partners."
          />
        </div>

        {/* Honest transparent placeholder notice per Section 12 */}
        <div
          className="smn-glass smn-rv max-w-2xl mx-auto mt-10 p-6 text-center"
          style={{ borderStyle: "dashed" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--tt)" }}>
            Leadership Profile Notice
          </p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Individual leadership bios and team member profiles are omitted until explicitly approved for publication—ensuring zero unverified credentials or fabricated team claims appear on this site.
          </p>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
