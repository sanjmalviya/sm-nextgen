import React from "react";
import {
  FaqAccordion,
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { SmnIcon } from "../../components/smn/SmnIcons";
import { GROWTH_ENGAGEMENTS } from "../../lib/smnData";

export const metadata = {
  title: "Growth Engagements | SM NextGen Collaboration Models",
  description:
    "Explore SM NextGen's five engagement models: Growth Diagnostic & Audit, Growth Project Sprint, Comprehensive Growth Partnership, Enterprise Growth Systems, and Executive Advisory.",
  alternates: {
    canonical: "https://www.smnextgen.com/how-we-grow/engagements",
  },
};

const FAQS = [
  {
    q: "Why doesn't SM NextGen list fixed package rates?",
    a: "Businesses come to us with very different scopes—from focused diagnostic audits to multi-channel web, automation, and demand builds. Every proposal is scoped transparently after understanding your goals and systems.",
  },
  {
    q: "Can we start with a Diagnostic or Sprint before a Partnership?",
    a: "Yes. Many clients begin with a Growth Diagnostic & Audit or a defined Project Sprint before expanding into a Comprehensive Growth Partnership.",
  },
  {
    q: "Do engagements include guaranteed revenue or ranking SLAs?",
    a: "No. We do not promise guaranteed revenue, ROI, or third-party search rankings. We commit to disciplined execution, clear communication, and evidence-led optimization.",
  },
];

export default function EngagementsPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "How We Grow", href: "/how-we-grow" },
          { label: "Growth Engagements" },
        ]}
        eyebrow="Engagement Models"
        title="Structured Ways to Work Together."
        lead="Five clear collaboration models scoped around your priorities and internal team capacity."
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Discuss the Right Model
            </PillButton>
            <PillButton href="/how-we-grow/growth-diagnostic" variant="secondary">
              Explore Growth Diagnostic
            </PillButton>
          </>
        }
      />

      <Section
        title="Five Engagement Models"
        lead="Clear scope, mutual responsibilities, and practical outcomes."
      >
        <div className="grid gap-5 max-w-4xl mx-auto text-left">
          {GROWTH_ENGAGEMENTS.map((eng) => (
            <article
              key={eng.title}
              className="smn-card smn-glass smn-rv"
              style={{ textAlign: "left" }}
            >
              <span className="smn-wm" aria-hidden="true">
                <SmnIcon name={eng.iconKey} />
              </span>
              <div className="flex items-center gap-3.5 mb-3">
                <div className="smn-ic" style={{ margin: 0 }}>
                  <SmnIcon name={eng.iconKey} />
                </div>
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--tt)" }}
                  >
                    Model {eng.num}
                  </span>
                  <h2 style={{ fontSize: "clamp(20px, 2.8vw, 25px)", margin: 0 }}>
                    {eng.title}
                  </h2>
                </div>
              </div>

              <p className="mb-4" style={{ color: "var(--muted)" }}>
                {eng.shortDesc}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-[14px]" style={{ color: "var(--muted)" }}>
                <p>
                  <b style={{ color: "var(--text)" }}>Scope:</b> {eng.scope}
                </p>
                <p>
                  <b style={{ color: "var(--text)" }}>Best Suited For:</b> {eng.suitability}
                </p>
                <p>
                  <b style={{ color: "var(--text)" }}>Shared Responsibilities:</b>{" "}
                  {eng.responsibilities}
                </p>
                <p>
                  <b style={{ color: "var(--tt)" }}>Expected Outcome:</b> {eng.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <FaqAccordion faqs={FAQS} />
      <FinalCTA />
    </main>
  );
}
