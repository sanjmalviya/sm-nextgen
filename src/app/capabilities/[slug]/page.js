import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedDashboard } from "../../components/smn/AnimatedDashboards";
import { SmnIcon } from "../../components/smn/SmnIcons";
import {
  FaqAccordion,
  FinalCTA,
  FlowChips,
  GlassCard,
  PageHero,
  PillButton,
  Section,
} from "../../components/smn/SmnPrimitives";
import { CAPABILITY_PILLARS, CASE_STUDIES } from "../../lib/smnData";

export function generateStaticParams() {
  return CAPABILITY_PILLARS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pillar = CAPABILITY_PILLARS.find((c) => c.slug === slug);
  if (!pillar) return { title: "Capability | SM NextGen" };
  return {
    title: `${pillar.title} | SM NextGen`,
    description: pillar.longDesc,
    alternates: {
      canonical: `https://www.smnextgen.com/capabilities/${pillar.slug}`,
    },
  };
}

export default async function CapabilityDetailPage({ params }) {
  const { slug } = await params;
  const idx = CAPABILITY_PILLARS.findIndex((c) => c.slug === slug);
  if (idx === -1) notFound();

  const pillar = CAPABILITY_PILLARS[idx];
  const prev = CAPABILITY_PILLARS[(idx + 5) % 6];
  const next = CAPABILITY_PILLARS[(idx + 1) % 6];
  const relatedWork = CASE_STUDIES.filter((cs) =>
    cs.relatedCapabilities.some((rc) => rc.href.endsWith(pillar.slug))
  );

  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[
          { label: "Capabilities", href: "/capabilities" },
          { label: pillar.title },
        ]}
        eyebrow={`Pillar 0${idx + 1} · ${pillar.nodeLabel}`}
        title={pillar.title}
        lead={pillar.shortDesc}
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Start a Growth Conversation
            </PillButton>
            <PillButton href="/capabilities" variant="secondary">
              All Capabilities
            </PillButton>
          </>
        }
      />

      <Section>
        <AnimatedDashboard type={pillar.slug} />
      </Section>

      {/* Relevant Business Challenges */}
      <Section
        title="Challenges This Solves"
        lead={pillar.longDesc}
      >
        <div className="smn-g3">
          {pillar.challenges.map((ch, i) => (
            <GlassCard
              key={i}
              iconKey="pulse"
              badge={`Challenge 0${i + 1}`}
              description={ch}
            />
          ))}
        </div>
      </Section>

      {/* Our Approach & Services */}
      <Section title="Our Approach &amp; Solutions" lead={pillar.approach}>
        <div className="smn-sv">
          {pillar.services.map((srv) => (
            <Link
              key={srv.name}
              href={srv.href}
              className="smn-svc smn-glass smn-rv hover:scale-[1.02] transition-transform"
            >
              <SmnIcon name="check" />
              <span>{srv.name}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Deliverables & Who It Is Suitable For */}
      <Section
        title="Typical Deliverables &amp; Suitability"
        lead="Every engagement is scoped cleanly around verified business priorities."
      >
        <div className="smn-g3 wide">
          <GlassCard
            iconKey="layers"
            title="Typical Deliverables"
            extra={
              <ul
                className="text-left space-y-2 mt-4 text-[14.5px]"
                style={{ color: "var(--muted)" }}
              >
                {pillar.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span style={{ color: "var(--tt)" }}>✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            }
          />
          <GlassCard
            iconKey="users"
            title="Who It Is Suitable For"
            extra={
              <ul
                className="text-left space-y-2 mt-4 text-[14.5px]"
                style={{ color: "var(--muted)" }}
              >
                {pillar.suitableFor.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span style={{ color: "var(--tt)" }}>•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            }
          />
        </div>
      </Section>

      {/* Connected System Links */}
      <Section
        title="How It Connects to Other Capabilities"
        lead="Each capability feeds the next, ensuring strategy, marketing, digital experience, automation, intelligence, and operations work together."
      >
        <FlowChips
          items={[
            { label: `← ${prev.title}`, href: `/capabilities/${prev.slug}` },
            { label: pillar.title },
            { label: `${next.title} →`, href: `/capabilities/${next.slug}` },
          ]}
          activeIdx={1}
        />
      </Section>

      {/* Related Projects if applicable */}
      {relatedWork.length > 0 && (
        <Section
          title="Relevant Work"
          lead="Projects where this capability played a direct role."
        >
          <div className="smn-g3">
            {relatedWork.map((cs) => (
              <GlassCard
                key={cs.slug}
                iconKey="brief"
                badge={cs.badge}
                title={cs.title}
                description={`${cs.client} · ${cs.category}`}
                href={`/our-work#${cs.slug}`}
                moreText="Read project details →"
              />
            ))}
          </div>
        </Section>
      )}

      <FaqAccordion faqs={pillar.faqs} />
      <FinalCTA />
    </main>
  );
}
