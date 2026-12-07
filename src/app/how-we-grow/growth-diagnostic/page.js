import React from "react";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { SmnIcon } from "../../components/smn/SmnIcons";

export const metadata = {
  title: "Growth Diagnostic & Audit | SM NextGen",
  description:
    "Identify what is holding back customer acquisition, conversion rates, lead response, and operational clarity through a structured SM NextGen Growth Diagnostic & Audit.",
  alternates: {
    canonical: "https://www.smnextgen.com/how-we-grow/growth-diagnostic",
  },
};

const ASSESSMENT_AREAS = [
  {
    title: "Market Positioning & Offer Clarity",
    desc: "How clearly your value proposition stands out to buyers vs competitors.",
    iconKey: "target",
  },
  {
    title: "Demand & Search Visibility",
    desc: "Search engine, local Maps, social, and paid channel effectiveness and tracking hygiene.",
    iconKey: "mega",
  },
  {
    title: "Website & Conversion Experience",
    desc: "Messaging flow, mobile usability, page friction, and enquiry call-to-action paths.",
    iconKey: "browser",
  },
  {
    title: "Lead Follow-Up & Automation",
    desc: "Response velocity, CRM capture, WhatsApp handoffs, and manual bottlenecks.",
    iconKey: "cog",
  },
  {
    title: "Measurement & Attribution",
    desc: "Whether leadership can connect marketing effort directly to qualified pipeline.",
    iconKey: "chart",
  },
];

export default function GrowthDiagnosticPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "How We Grow", href: "/how-we-grow" },
          { label: "Growth Diagnostic & Audit" },
        ]}
        eyebrow="Engagement Model 01"
        title="Growth Diagnostic &amp; Audit"
        lead="Before scaling campaigns or rebuilding tools, find out exactly where opportunities are being lost and what deserves priority attention."
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Request a Diagnostic Scoping Call
            </PillButton>
            <PillButton href="/how-we-grow/engagements" variant="secondary">
              View All Engagements
            </PillButton>
          </>
        }
      />

      <Section
        title="When a Diagnostic Matters Most"
        lead="Spending more on ads or adding new software rarely fixes underlying conversion, messaging, or follow-up gaps."
      >
        <div className="smn-g3">
          <GlassCard
            iconKey="pulse"
            title="Unclear ROI From Marketing"
            description="Traffic and impressions rise, yet leadership cannot confirm which activities generate genuine business."
          />
          <GlassCard
            iconKey="funnel"
            title="Leads Failing to Convert"
            description="Enquiries arrive intermittently, but response delays and confusing website steps stall pipeline progress."
          />
          <GlassCard
            iconKey="layers"
            title="Disconnected Vendors & Tools"
            description="SEO, paid media, web updates, and CRM follow-ups operate in silos with no shared roadmap."
          />
        </div>
      </Section>

      <Section
        title="Five Diagnostic Assessment Areas"
        lead="What we examine inside your growth system."
      >
        <div className="smn-g3">
          {ASSESSMENT_AREAS.map((area) => (
            <GlassCard
              key={area.title}
              iconKey={area.iconKey}
              title={area.title}
              description={area.desc}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Deliverables &amp; Prioritized Findings"
        lead="Comprehensive Growth Diagnostics are commercially scoped engagements tailored to business complexity—you walk away with clear ownership of every finding."
      >
        <div className="smn-sv">
          {[
            "Structured Audit Findings Across Demand, Web, CRM & Tracking",
            "Prioritized Impact vs Effort Action Matrix",
            "Recommended Immediate Fixes vs Long-Term System Upgrades",
            "Executive Walkthrough With Practical Next Steps",
          ].map((item) => (
            <div key={item} className="smn-svc smn-glass smn-rv">
              <SmnIcon name="check" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="smn-g3 wide" style={{ marginTop: 28 }}>
          <GlassCard
            iconKey="users"
            title="Who This Is Built For"
            description="Growing SMEs, established businesses, and funded startups evaluating a strategic shift, website rebuild, or unified marketing investment."
          />
          <GlassCard
            iconKey="compass"
            title="Recommended Next Steps"
            description="Share your goals on a brief discovery call so we can scope the diagnostic depth aligned with your channels and internal systems."
            href="/contact"
            moreText="Book a discovery conversation →"
          />
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
