import Link from "next/link";
import {
  FinalCTA,
  PageHero,
  Section,
} from "../components/smn/SmnPrimitives";

export const metadata = {
  title: "Privacy Policy | SM NextGen — Business Growth Partner",
  description:
    "Read the official privacy policy of SM NextGen. Learn how we handle client data, Growth OS telemetry, and Google Business Profile permissions with complete confidentiality.",
  alternates: {
    canonical: "https://www.smnextgen.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Legal", href: "/legal" }, { label: "Privacy Policy" }]}
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        lead="Last Updated: 21 October 2026 | Effective for SM NextGen Website & Growth OS Software."
      />

      <Section>
        <div
          className="smn-glass max-w-4xl mx-auto p-8 sm:p-12 text-left space-y-6 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              1. Information We Collect
            </h2>
            <p>
              We collect information to deliver business growth engagements and operate the Growth OS software platform:
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>
                <b>Contact Enquiries:</b> Name, business email, phone/WhatsApp, company, website, area of support, and growth challenge details shared voluntarily.
              </li>
              <li>
                <b>Growth OS Accounts:</b> Email, workspace profile details, and role permissions.
              </li>
              <li>
                <b>Authorized Google Business Profile Data:</b> When connected explicitly via Google OAuth, authorized profile metadata and reviews are read to run audits and draft review responses.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              2. Customer Data Ownership &amp; Protection
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>We never sell client or customer data to third-party brokers or advertisers.</li>
              <li>Client data inside Growth OS is isolated to power that workspace’s audit score and workflows.</li>
              <li>All data transit uses TLS encryption.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              3. Google API Limited Use Policy
            </h2>
            <p>
              Growth OS adheres strictly to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--tt)", textDecoration: "underline" }}
              >
                Google API Services User Data Policy
              </a>
              , including Limited Use requirements. Disconnect Google access anytime via{" "}
              <Link href="/data-deletion" style={{ color: "var(--tt)", textDecoration: "underline" }}>
                Data Deletion &amp; Disconnection
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              4. Analytics &amp; Advertising Measurement (Meta &amp; Google Ads)
            </h2>
            <p>
              We use Google Tag Manager, Google Analytics 4 (GA4), Meta Pixel, and the Meta Conversions API (CAPI) to measure website visits, enquiry conversions, and advertising campaign performance. Contact fields (such as email or phone number) submitted on enquiry forms may be cryptographically hashed (SHA-256) server-side for conversion matching and event deduplication. You may manage or block cookies anytime via your browser settings or review our{" "}
              <Link href="/cookie-policy" style={{ color: "var(--tt)", textDecoration: "underline" }}>
                Cookie Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              5. Data Protection Contact
            </h2>
            <p>
              SM NextGen · HPPQ+Q5V, Sunderwas, Ganapati Nagar, Udaipur, Rajasthan 313001, India · Email: info@smnextgen.com · Phone: +91 70735 38077
            </p>
          </section>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
