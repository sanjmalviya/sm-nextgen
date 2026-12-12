import React from "react";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../components/smn/SmnPrimitives";
import { INDUSTRIES_LIST } from "../lib/smnData";

export const metadata = {
  title: "Industries We Serve | SM NextGen",
  description:
    "How SM NextGen adapts growth strategy, marketing, conversion experience, AI automation, and data systems across B2B & SaaS, D2C & E-commerce, Healthcare, Hospitality, Real Estate, Education, Manufacturing, and Professional Services.",
  alternates: {
    canonical: "https://www.smnextgen.com/industries",
  },
};

export default function IndustriesPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Industries"
        title="Different Industries. Connected Growth Thinking."
        lead="We adapt our approach to your market, customer behaviour, sales cycle and business objectives without forcing a generic playbook."
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Discuss Your Industry
            </PillButton>
            <PillButton href="/capabilities" variant="secondary">
              Explore Capabilities
            </PillButton>
          </>
        }
      />

      <Section
        title="Sectors We Support"
        lead="Tailored acquisition, conversion, and workflow systems for your buying cycle."
      >
        <div className="smn-g3">
          {INDUSTRIES_LIST.map((ind) => (
            <GlassCard
              key={ind.id}
              iconKey={ind.iconKey}
              title={ind.name}
              description={ind.desc}
              href="/contact"
              moreText="Discuss your industry →"
            >
              <p
                className="text-[13px] mt-3 pt-3 border-t text-left"
                style={{ borderColor: "var(--dv)", color: "var(--muted)" }}
              >
                <b style={{ color: "var(--text)" }}>Focus:</b>{" "}
                {ind.focus.join(" · ")}
              </p>
            </GlassCard>
          ))}
        </div>

        <p className="smn-stmt smn-rv">
          Different category? Our diagnostic adapts cleanly to your buyers and business model.
        </p>
      </Section>

      <FinalCTA />
    </main>
  );
}
