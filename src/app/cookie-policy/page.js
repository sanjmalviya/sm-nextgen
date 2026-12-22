import { FinalCTA, PageHero, Section } from "../components/smn/SmnPrimitives";

export const metadata = {
  title: "Cookie Policy | SM NextGen",
  description:
    "Learn how SM NextGen uses essential and preference storage for theme modes and authenticated Growth OS sessions.",
  alternates: {
    canonical: "https://www.smnextgen.com/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Legal", href: "/legal" }, { label: "Cookie Policy" }]}
        eyebrow="Browser Preferences"
        title="Cookie Policy"
        lead="Last Updated: 21 October 2026 | Essential session tokens and theme preference storage."
      />

      <Section>
        <div
          className="smn-glass max-w-4xl mx-auto p-8 sm:p-12 text-left space-y-6 text-sm sm:text-base leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              1. What Are Cookies?
            </h2>
            <p>
              Cookies and local browser storage allow websites to remember your visual preferences (such as light/dark mode) and maintain secure Growth OS workspace sessions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              2. Categories Used
            </h2>
            <ul className="list-disc list-inside space-y-1.5 pl-2">
              <li>
                <b>Essential Session Tokens:</b> Maintain signed-in authentication inside Growth OS.
              </li>
              <li>
                <b>Preference Storage:</b> Remember light/dark theme settings.
              </li>
              <li>
                <b>Analytics &amp; Advertising Measurement:</b> Google Tag Manager, Google Analytics 4 (GA4), and Meta Pixel cookies (such as <code>_fbp</code> and <code>_fbc</code>) used to measure aggregate traffic, enquiry conversions, and server-side event deduplication via Meta Conversions API.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--text)" }}>
              3. Managing Preferences
            </h2>
            <p>
              You can clear or restrict cookies anytime in your browser settings. Restricting essential session cookies may sign you out of authenticated Growth OS workspaces.
            </p>
          </section>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
