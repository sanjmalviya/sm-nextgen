import Link from "next/link";
import { AnimatedDashboard } from "../components/smn/AnimatedDashboards";
import { SmnIcon } from "../components/smn/SmnIcons";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../components/smn/SmnPrimitives";
import { CAPABILITY_PILLARS } from "../lib/smnData";

export const metadata = {
  title: "Capabilities | SM NextGen — Six Connected Business Growth Pillars",
  description:
    "Explore SM NextGen's six official capability pillars: Growth Strategy & Positioning, Marketing & Demand Generation, Conversion & Digital Experience, AI & Business Automation, Data & Intelligence, and Business Operations & Support.",
  alternates: {
    canonical: "https://www.smnextgen.com/capabilities",
  },
};

export default function CapabilitiesPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Capabilities" }]}
        eyebrow="Capabilities"
        title="The Right Capabilities. Built Around Your Business."
        lead="Strategic, marketing, digital, and AI capabilities unified around your next stage of growth."
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Start a Growth Conversation
            </PillButton>
            <PillButton href="/how-we-grow" variant="secondary">
              Explore How We Grow
            </PillButton>
          </>
        }
      />

      <Section>
        <AnimatedDashboard type="capabilities" />
      </Section>

      <Section
        title="One Unified Growth Engine."
        lead="Strategy feeds web engineering, digital experiences convert demand, and AI streamlines follow-ups."
      >
        <div className="smn-sv">
          {[
            "Single Point of Strategic Accountability",
            "Zero Handoff Friction Between Teams",
            "Unified Attribution & Decision Metrics",
            "Continuous Optimization Cycles",
          ].map((item) => (
            <div key={item} className="smn-svc smn-glass smn-rv">
              <SmnIcon name="check" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Six Strategic Growth Pillars"
        lead="Integrated execution across strategy, demand, experience, AI automation, intelligence, and operations."
      >
        <div className="smn-g3">
          {CAPABILITY_PILLARS.map((pillar, i) => (
            <GlassCard
              key={pillar.slug}
              iconKey={pillar.iconKey}
              badge={`Pillar 0${i + 1}`}
              title={pillar.title}
              description={pillar.shortDesc}
              href={`/capabilities/${pillar.slug}`}
              moreText="Explore capability →"
            />
          ))}
        </div>

        <p className="smn-stmt smn-rv">
          Looking for our standalone Google Business Profile software platform?{" "}
          <Link href="/growth-os" style={{ color: "var(--tt)", textDecoration: "underline" }}>
            Explore Growth OS separately →
          </Link>
        </p>
      </Section>

      <FinalCTA />
    </main>
  );
}
