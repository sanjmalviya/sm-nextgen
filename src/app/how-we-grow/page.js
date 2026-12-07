import Link from "next/link";
import MethodologyCycleSection from "../components/home_smn/MethodologyCycleSection";
import { AnimatedDashboard } from "../components/smn/AnimatedDashboards";
import {
  FaqAccordion,
  FinalCTA,
  FlowChips,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../components/smn/SmnPrimitives";
import { SmnIcon } from "../components/smn/SmnIcons";
import {
  CASE_STUDIES,
  GROWTH_ENGAGEMENTS,
  GROWTH_JOURNEY,
  METHODOLOGY_STAGES,
} from "../lib/smnData";

export const metadata = {
  title: "How We Grow | SM NextGen Business Growth Methodology",
  description:
    "Explore SM NextGen's connected growth journey and six-step methodology: Discover, Diagnose, Strategize, Build, Optimize and Scale.",
  alternates: {
    canonical: "https://www.smnextgen.com/how-we-grow",
  },
};

const FAQS = [
  {
    q: "How is this different from hiring a traditional agency?",
    a: "We connect business strategy, marketing, digital experience, AI automation, and reporting around shared commercial objectives instead of running isolated channel activities.",
  },
  {
    q: "Does every business follow the same sequence?",
    a: "Our six-step framework stays structured—Discover, Diagnose, Strategize, Build, Optimize, Scale—while the specific priorities and execution plan adapt to your stage and starting point.",
  },
  {
    q: "Can we begin with a focused Growth Diagnostic before ongoing work?",
    a: "Yes. Many businesses begin with a Growth Diagnostic & Audit or a defined Growth Project Sprint before committing to a broader partnership.",
  },
  {
    q: "How do you measure progress?",
    a: "We track clear indicators tied to your objectives—such as lead flow, enquiry quality, conversion velocity, acquisition costs, and operational time saved.",
  },
];

export default function HowWeGrowPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "How We Grow" }]}
        eyebrow="How We Grow"
        title="Growth Is a Process. We Make It Work."
        lead="Every business has a different starting point. We follow a structured methodology to understand challenges, prioritize opportunities, and build sustainable systems."
        actions={
          <>
            <PillButton href="/how-we-grow/process" variant="primary">
              Explore Six-Step Process
            </PillButton>
            <PillButton href="/how-we-grow/growth-diagnostic" variant="secondary">
              Growth Diagnostic &amp; Audit
            </PillButton>
          </>
        }
      />

      {/* Connected Growth Journey */}
      <Section
        title="The Connected Growth Journey"
        lead="From clarity of strategy to repeatable scale across eight linked commercial stages."
      >
        <FlowChips items={GROWTH_JOURNEY} />
        <AnimatedDashboard type="how-we-grow" />
      </Section>

      {/* Interactive Tabbed Methodology */}
      <Section
        title="Our Six-Step Methodology"
        lead="Discover → Diagnose → Strategize → Build → Optimize → Scale."
      >
        <MethodologyCycleSection />

        <div className="smn-steps" style={{ marginTop: 48 }}>
          {METHODOLOGY_STAGES.map((stage) => (
            <div key={stage.name} className="smn-step smn-glass smn-rv">
              <span className="smn-wm" aria-hidden="true">
                <SmnIcon name={stage.iconKey} />
              </span>
              <div className="smn-ic">
                <SmnIcon name={stage.iconKey} />
              </div>
              <h3>{stage.name}</h3>
              <p>{stage.shortDesc}</p>
              <p className="smn-fo">
                <b>Focus:</b> {stage.focus}
              </p>
            </div>
          ))}
        </div>

        <div className="smn-cta smn-rv">
          <PillButton href="/how-we-grow/process" variant="primary">
            Read Deep-Dive Process →
          </PillButton>
          <PillButton href="/how-we-grow/engagements" variant="secondary">
            Explore Engagement Models
          </PillButton>
        </div>
      </Section>

      {/* Growth Engagements Preview */}
      <Section
        title="Flexible Engagement Models"
        lead="Choose the collaboration depth aligned with your current goals and internal team."
      >
        <div className="smn-g3">
          {GROWTH_ENGAGEMENTS.slice(0, 3).map((eng) => (
            <GlassCard
              key={eng.title}
              iconKey={eng.iconKey}
              badge={`Model ${eng.num}`}
              title={eng.title}
              description={eng.shortDesc}
              href={eng.href}
              moreText="View model details →"
            />
          ))}
        </div>
      </Section>

      {/* Relevant Work */}
      <Section title="Work Guided by This Process">
        <div className="smn-g3">
          {CASE_STUDIES.map((cs) => (
            <GlassCard
              key={cs.slug}
              iconKey="brief"
              badge={cs.badge}
              title={cs.title}
              description={`${cs.client} · ${cs.category}`}
              href={`/our-work#${cs.slug}`}
              moreText="View work →"
            />
          ))}
        </div>
      </Section>

      <FaqAccordion faqs={FAQS} />
      <FinalCTA />
    </main>
  );
}
