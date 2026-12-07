import React from "react";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { PHILOSOPHY_PRINCIPLES } from "../../lib/smnData";

export const metadata = {
  title: "Our Philosophy | Nine Principles Behind SM NextGen",
  description:
    "The nine foundational principles guiding every SM NextGen engagement: strategy before tactics, integration over isolation, outcomes over activity, systems over short-term fixes, and validate before scaling.",
  alternates: {
    canonical: "https://www.smnextgen.com/company/philosophy",
  },
};

export default function CompanyPhilosophyPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "Company", href: "/company/about" },
          { label: "Our Philosophy" },
        ]}
        eyebrow="Company Philosophy"
        title="Nine Principles That Guide Everything We Build."
        lead="Sustainable growth comes from connected strategy, clean execution, honest measurement, and respect for your customer relationships."
        actions={
          <>
            <PillButton href="/how-we-grow" variant="primary">
              See How We Grow
            </PillButton>
            <PillButton href="/contact" variant="secondary">
              Start a Growth Conversation
            </PillButton>
          </>
        }
      />

      <Section
        title="How We Think About Business Growth"
        lead="Every recommendation we make is filtered through these nine commitments."
      >
        <div className="smn-g3">
          {PHILOSOPHY_PRINCIPLES.map((item) => (
            <GlassCard
              key={item.title}
              iconKey={item.iconKey}
              badge={`Principle ${item.num}`}
              title={item.title}
              description={item.desc}
            />
          ))}
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
