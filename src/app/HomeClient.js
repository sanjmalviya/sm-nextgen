"use client";

import React from "react";
import HeroSphereScroll from "./components/home_smn/HeroSphereScroll";
import StackedWindowsSection from "./components/home_smn/StackedWindowsSection";
import ConnectedGrowthSection from "./components/home_smn/ConnectedGrowthSection";
import TangibleHoverZone from "./components/home_smn/TangibleHoverZone";
import CapabilitiesWheelSection from "./components/home_smn/CapabilitiesWheelSection";
import MethodologyCycleSection from "./components/home_smn/MethodologyCycleSection";
import {
  FinalCTA,
  FlowChips,
  GlassCard,
  PillButton,
  Section,
} from "./components/smn/SmnPrimitives";
import {
  CASE_STUDIES,
  GROWTH_CHALLENGES,
  GROWTH_ENGAGEMENTS,
  GROWTH_OS_FEATURES,
  GROWTH_OS_WORKFLOW,
  WHO_WE_WORK_WITH,
} from "./lib/smnData";

export default function HomeClient() {
  return (
    <main id="main" className="relative z-[1]">
      {/* 1. HERO SECTION (3D Particle Sphere Morph + Dual Headline Choreography) */}
      <HeroSphereScroll />

      {/* 2. BUSINESS GROWTH CHALLENGES */}
      <Section
        title="Growth Gets Harder When Every Part Works Separately."
        lead="More traffic doesn’t mean more sales when marketing, conversion, and follow-ups don’t connect."
      >
        <div className="smn-g3">
          {GROWTH_CHALLENGES.map((item) => (
            <GlassCard
              key={item.title}
              iconKey={item.iconKey}
              title={item.title}
              description={item.desc}
            />
          ))}
        </div>
        <p className="smn-stmt smn-rv">
          Build one connected system where every key activity works toward growth.
        </p>
      </Section>

      {/* 3. STICKY STACKED WINDOWS / INTERACTIVE FLIP DECK */}
      <StackedWindowsSection />

      {/* 4. CONNECTED GROWTH MODEL (Journey + Operating Dimensions + Interactive Orbital Ring) */}
      <ConnectedGrowthSection />

      {/* 5. GROWTH, MADE TANGIBLE (Interactive Hover/Tap Kinetic Zone) */}
      <TangibleHoverZone />

      {/* 6. SIX CAPABILITY PILLARS (3D Perspective Wheel + Official Pillars) */}
      <CapabilitiesWheelSection />

      {/* 7. OUR METHODOLOGY (Discover -> Diagnose -> Strategize -> Build -> Optimize -> Scale) */}
      <Section
        id="how-we-grow"
        title="From Business Challenges to Measurable Progress."
        lead="A clear six-step process tailored around your business, not a generic playbook."
      >
        <MethodologyCycleSection />
        <div className="smn-cta smn-rv">
          <PillButton href="/how-we-grow" variant="primary">
            Explore Our Approach
          </PillButton>
          <PillButton href="/how-we-grow/process" variant="secondary">
            Explore Six-Step Process
          </PillButton>
        </div>
      </Section>

      {/* 8. SELECTED WORK (Genuine & Clearly Labelled Projects Only) */}
      <Section
        id="our-work"
        title="Real Business Challenges. Thoughtful Strategies."
        lead="Genuine client engagements alongside clearly labelled concept work."
      >
        <div className="smn-g3">
          {CASE_STUDIES.map((cs) => (
            <GlassCard
              key={cs.slug}
              iconKey="brief"
              badge={cs.badge}
              title={cs.title}
              description={`${cs.client} · ${cs.category}`}
              href={`/our-work#${cs.slug}`}
              moreText="View project details →"
            />
          ))}
        </div>
      </Section>

      {/* 9. WHO WE WORK WITH & GROWTH ENGAGEMENTS */}
      <Section
        title="Built for Businesses Ready for Connected Growth."
        lead="We partner with teams who value clarity, systems, and disciplined execution."
      >
        <div className="smn-g3">
          {WHO_WE_WORK_WITH.map((item) => (
            <GlassCard
              key={item.title}
              iconKey={item.iconKey}
              title={item.title}
              description={item.desc}
            />
          ))}
        </div>

        <h3
          className="smn-h2 smn-rv"
          style={{ marginTop: 64, fontSize: "clamp(24px, 3.2vw, 34px)" }}
        >
          Growth Engagements
        </h3>
        <p className="smn-lead smn-rv" style={{ marginBottom: 30 }}>
          Flexible scopes tailored to your goals and team capacity.
        </p>

        <div className="smn-g3">
          {GROWTH_ENGAGEMENTS.map((eng) => (
            <GlassCard
              key={eng.title}
              iconKey={eng.iconKey}
              badge={`Model ${eng.num}`}
              title={eng.title}
              description={eng.shortDesc}
              href={eng.href}
              moreText="Learn more →"
            />
          ))}
        </div>
      </Section>

      {/* 10. GROWTH OS (Clearly Separated Proprietary SaaS Product) */}
      <section className="smn-sec">
        <div className="smn-wrap">
          <div className="smn-os smn-glass smn-rv">
            <div style={{ textAlign: "left" }}>
              <p className="smn-eb" style={{ textAlign: "left" }}>
                Our Separate Software Product
              </p>
              <h2 className="smn-h2" style={{ textAlign: "left" }}>
                Smarter Growth Starts With Better Systems.
              </h2>
              <p className="smn-lead" style={{ margin: "0 0 22px", textAlign: "left" }}>
                Growth OS is our evolving SaaS platform for local visibility and
                actionable recommendations, starting with Google Business Profile
                Growth.
              </p>
              <div className="smn-cta" style={{ marginTop: 14, justifyContent: "flex-start" }}>
                <PillButton href="/growth-os" variant="primary">
                  Explore Growth OS
                </PillButton>
                <PillButton href="/contact" variant="secondary">
                  Request Early Access
                </PillButton>
              </div>
            </div>

            <div>
              <FlowChips items={GROWTH_OS_WORKFLOW} />
              <div className="smn-fl">
                {GROWTH_OS_FEATURES.slice(0, 4).map((feat) => (
                  <div key={feat.title}>
                    <span>{feat.title}</span>
                    <span
                      className={`smn-st ${
                        feat.status === "Available" ? "ok" : ""
                      }`}
                    >
                      {feat.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <FinalCTA />
    </main>
  );
}
