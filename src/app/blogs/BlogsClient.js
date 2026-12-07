"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FinalCTA,
  GlassCard,
  PageHero,
  Section,
} from "../components/smn/SmnPrimitives";

const FALLBACK_ARTICLES = [
  {
    _id: "fb-1",
    title: "Why Marketing Activity Does Not Always Translate into Business Growth",
    slug: "why-marketing-activity-does-not-always-translate-into-business-growth",
    category: "Business Growth",
    excerpt:
      "More traffic does not automatically mean more customers. Understand why disconnected marketing campaigns struggle without aligned conversion and follow-up systems.",
    createdAt: "2026-01-15",
  },
  {
    _id: "fb-2",
    title: "How to Identify the Biggest Bottleneck in Your Sales Funnel",
    slug: "how-to-identify-the-biggest-bottleneck-in-your-sales-funnel",
    category: "Conversion & Revenue",
    excerpt:
      "Locate where interested visitors and enquiries lose momentum between first click and closed business.",
    createdAt: "2026-01-20",
  },
  {
    _id: "fb-3",
    title: "CAC vs LTV: What Business Owners Should Understand",
    slug: "cac-vs-ltv-what-business-owners-should-understand",
    category: "Data & Intelligence",
    excerpt:
      "Why scaling acquisition budgets without tracking customer acquisition cost and retention leads to margin squeeze.",
    createdAt: "2026-02-01",
  },
  {
    _id: "fb-4",
    title: "What a Business Website Needs Beyond Good Design",
    slug: "what-a-business-website-needs-beyond-good-design",
    category: "Digital Experience",
    excerpt:
      "A business website should explain your offer clearly, load quickly across mobile networks, and guide buyers smoothly toward an enquiry.",
    createdAt: "2026-02-10",
  },
  {
    _id: "fb-5",
    title: "Local SEO Foundations for Service Businesses",
    slug: "local-seo-foundations-for-service-businesses",
    category: "Marketing & Demand",
    excerpt:
      "How accurate Google Business Profile categories, consistent citations, and active review responses strengthen local search discovery.",
    createdAt: "2026-02-18",
  },
  {
    _id: "fb-6",
    title: "Where AI Automation Actually Helps a Growing Business",
    slug: "where-ai-automation-actually-helps-a-growing-business",
    category: "AI & Automation",
    excerpt:
      "Looking past hype: practical workflows like instant enquiry acknowledgement, WhatsApp routing, and structured CRM intake.",
    createdAt: "2026-02-25",
  },
];

export default function BlogsClient({ initialBlogs = [] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const articles = initialBlogs.length > 0 ? initialBlogs : FALLBACK_ARTICLES;
  const hasSanitySlug = initialBlogs.length > 0;

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    articles.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const catOk = category === "All" || a.category === category;
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        a.title?.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.category?.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [articles, category, search]);

  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Insights" }]}
        eyebrow="Growth Lab · Insights"
        title="Practical Thinking on Strategy, Marketing, Technology &amp; Systems."
        lead="Notes, frameworks, and breakdowns on building connected growth engines rather than isolated campaigns."
      >
        <div className="max-w-md mx-auto mt-8">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles by topic..."
            aria-label="Search insights"
            className="smn-input !rounded-full text-center"
          />
        </div>
      </PageHero>

      <Section>
        <div className="smn-cyt mb-10" role="group" aria-label="Filter insights by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? "on" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="smn-g3">
          {filtered.map((art) => (
            <GlassCard
              key={art._id || art.slug}
              iconKey="compass"
              badge={art.category || "Insights"}
              title={art.title}
              description={art.excerpt || "Practical insights from the SM NextGen Growth Lab."}
              href={hasSanitySlug ? `/blogs/${art.slug}` : "/contact"}
              moreText={hasSanitySlug ? "Read article →" : "Discuss this topic →"}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="smn-lead">No matching articles found for your filter.</p>
        )}
      </Section>

      <FinalCTA />
    </main>
  );
}
