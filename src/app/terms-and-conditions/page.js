import Link from "next/link";
import { FinalCTA, PageHero, Section } from "../components/smn/SmnPrimitives";

export const metadata = {
  title: "Terms & Conditions | SM NextGen",
  description:
    "Read the official terms and conditions governing SM NextGen Growth Services engagements and Growth OS software usage.",
  alternates: {
    canonical: "https://www.smnextgen.com/terms-and-conditions",
  },
};

export default function TermsPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Legal", href: "/legal" }, { label: "Terms & Conditions" }]}
        eyebrow="Legal & Client Agreement"
        title="Terms &amp; Conditions"
        lead="Effective Date: 21 October 2026 | SM NextGen Growth Services &amp; Growth OS."
      />

      <Section>
        <div
          className="smn-glass max-w-4xl mx-auto p-8 sm:p-12 text-left space-y-6 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing{" "}
              <Link href="/" style={{ color: "var(--tt)", textDecoration: "underline" }}>
                smnextgen.com
              </Link>
              , engaging Growth Services, or using{" "}
              <Link href="/growth-os" style={{ color: "var(--tt)", textDecoration: "underline" }}>
                Growth OS
              </Link>
              , you agree to these Terms and our Privacy Policy.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              2. Growth Services &amp; No False Outcome Guarantees
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>Deliverables and milestones are governed by agreed Statements of Work (SOW).</li>
              <li>Client-specific deliverables transfer ownership upon receipt of agreed milestone payments.</li>
              <li>We do not make false guarantees of fixed revenue, ROAS, or third-party search rankings.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              3. Growth OS Software Usage
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>Only authorized business owners or designated managers may connect Google Business Profiles.</li>
              <li>The SM NextGen Growth Score is an internal diagnostic indicator, not an official Google metric.</li>
              <li>AI-drafted review responses require human review before external publishing.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              4. Governing Law
            </h2>
            <p>
              Governed by the laws of India with exclusive jurisdiction in the courts of Udaipur, Rajasthan, India.
            </p>
          </section>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
