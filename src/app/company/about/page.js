import React from "react";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { BRAND, PHILOSOPHY_PRINCIPLES } from "../../lib/smnData";

export const metadata = {
  title: "About SM NextGen | Your Complete Business Growth Partner",
  description:
    "Learn about SM NextGen's connected growth approach—uniting business strategy, marketing, digital experience, AI automation, and data intelligence.",
  alternates: {
    canonical: "https://www.smnextgen.com/company/about",
  },
};

export default function CompanyAboutPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "Company" },
          { label: "About SM NextGen" },
        ]}
        eyebrow="About SM NextGen"
        title="A Partner That Understands the Bigger Picture."
        lead="We bring business strategy, marketing, digital experience, and automation together under one coordinated system."
        actions={
          <>
            <PillButton href="/company/philosophy" variant="primary">
              Our Philosophy
            </PillButton>
            <PillButton href="/company/team" variant="secondary">
              Founder &amp; Team
            </PillButton>
          </>
        }
      />

      <Section
        title="We Build Growth Engines, Not Just Ads."
        lead={`Technology-enabled Business Growth Partner for MSMEs and ambitious businesses, headquartered in ${BRAND.location}.`}
      >
        <div className="smn-g3 wide">
          <GlassCard
            iconKey="users"
            title="Strategic Reviews Tied to Business Priorities"
            description="Regular reviews connecting activities directly to commercial goals and sustainable growth."
          />
          <GlassCard
            iconKey="layers"
            title="Cross-Disciplinary Teams. One Goal."
            description="Strategy, marketing, engineering, and automation collaborating with shared accountability."
          />
        </div>
      </Section>

      <Section
        title="How We Think"
        lead="Nine operating principles guide how we advise, build, measure, and support client growth."
      >
        <div className="smn-g3">
          {PHILOSOPHY_PRINCIPLES.slice(0, 6).map((p) => (
            <GlassCard
              key={p.title}
              iconKey={p.iconKey}
              badge={`Principle ${p.num}`}
              title={p.title}
              description={p.desc}
            />
          ))}
        </div>

        <p className="smn-stmt smn-rv">
          One growth partner. A connected approach. A clearer direction for your business.
        </p>

        <div className="smn-cta smn-rv">
          <PillButton href="/company/philosophy" variant="secondary">
            Read All Nine Principles →
          </PillButton>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
