import React from "react";
import {
  FinalCTA,
  FlowChips,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { SmnIcon } from "../../components/smn/SmnIcons";
import { METHODOLOGY_STAGES } from "../../lib/smnData";

export const metadata = {
  title: "Our Six-Step Process | Discover to Scale — SM NextGen",
  description:
    "Explore every stage of the SM NextGen six-step methodology: Discover, Diagnose, Strategize, Build, Optimize, and Scale.",
  alternates: {
    canonical: "https://www.smnextgen.com/how-we-grow/process",
  },
};

export default function ProcessPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "How We Grow", href: "/how-we-grow" },
          { label: "Our Six-Step Process" },
        ]}
        eyebrow="Shared Company Methodology"
        title="Our Six-Step Process: Discover to Scale."
        lead="Each stage feeds concrete inputs into the next—keeping strategy, marketing, technology, and operations aligned."
        actions={
          <>
            <PillButton href="/how-we-grow/growth-diagnostic" variant="primary">
              Start With Growth Diagnostic
            </PillButton>
            <PillButton href="/contact" variant="secondary">
              Discuss Your Roadmap
            </PillButton>
          </>
        }
      />

      <Section>
        <FlowChips items={METHODOLOGY_STAGES.map((s) => s.name)} />
      </Section>

      <Section
        title="Stage-by-Stage Breakdown"
        lead="Objective, core activities, required inputs, deliverables, and how each stage connects forward."
      >
        <div className="grid gap-5 max-w-4xl mx-auto text-left">
          {METHODOLOGY_STAGES.map((stage) => (
            <article
              key={stage.name}
              className="smn-card smn-glass smn-rv"
              style={{ textAlign: "left" }}
            >
              <span className="smn-wm" aria-hidden="true">
                <SmnIcon name={stage.iconKey} />
              </span>
              <div className="flex items-center gap-3.5 mb-3">
                <div className="smn-ic" style={{ margin: 0 }}>
                  <SmnIcon name={stage.iconKey} />
                </div>
                <div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--tt)" }}
                  >
                    Stage {stage.num}
                  </span>
                  <h2 style={{ fontSize: "clamp(20px, 2.8vw, 26px)", margin: 0 }}>
                    {stage.name} — {stage.headline}
                  </h2>
                </div>
              </div>

              <p className="mb-4" style={{ color: "var(--muted)" }}>
                <b style={{ color: "var(--text)" }}>Objective:</b> {stage.objective}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 text-[14px]">
                <div>
                  <b className="block mb-1.5" style={{ color: "var(--text)" }}>
                    Key Activities
                  </b>
                  <ul className="space-y-1.5" style={{ color: "var(--muted)" }}>
                    {stage.activities.map((a) => (
                      <li key={a}>• {a}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2.5" style={{ color: "var(--muted)" }}>
                  <p>
                    <b style={{ color: "var(--text)" }}>Inputs:</b> {stage.inputs}
                  </p>
                  <p>
                    <b style={{ color: "var(--text)" }}>Outputs:</b> {stage.outputs}
                  </p>
                  <p>
                    <b style={{ color: "var(--tt)" }}>Next Stage Connection:</b>{" "}
                    {stage.nextRelation}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
