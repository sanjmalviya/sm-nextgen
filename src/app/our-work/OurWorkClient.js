"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FinalCTA,
  PageHero,
  PillButton,
  Section,
} from "../components/smn/SmnPrimitives";
import { SmnIcon } from "../components/smn/SmnIcons";
import { CASE_STUDIES } from "../lib/smnData";

const FILTERS = ["All", "Client Work", "Concept Case Study"];

export default function OurWorkClient() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.badge === filter);

  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Our Work" }]}
        eyebrow="Our Work"
        title="Real Business Challenges. Thoughtful Strategies."
        lead="Genuine client work alongside clearly labelled concept architectures—without inflated vanity metrics."
        actions={
          <>
            <PillButton href="/contact" variant="primary">
              Discuss Your Project
            </PillButton>
            <PillButton href="/capabilities" variant="secondary">
              Explore Capabilities
            </PillButton>
          </>
        }
      />

      <Section>
        {/* Category Filter Pills */}
        <div className="smn-cyt mb-10" role="group" aria-label="Filter projects">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={filter === cat ? "on" : ""}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Full Case Study Cards */}
        <div className="grid gap-6">
          {visible.map((cs) => (
            <article
              key={cs.slug}
              id={cs.slug}
              className="smn-card smn-glass smn-case smn-rv"
            >
              <span className="smn-wm" aria-hidden="true">
                <SmnIcon name="brief" />
              </span>

              <span className="smn-bd">{cs.badge}</span>
              <p className="smn-eb2">{cs.category}</p>
              <h3>{cs.title}</h3>
              <p className="smn-where">
                {cs.client} · {cs.location}
              </p>

              <p style={{ color: "var(--muted)" }}>{cs.overview}</p>

              <div
                className="text-left mt-5 pt-5 border-t grid sm:grid-cols-2 gap-3.5 text-[14px]"
                style={{ borderColor: "var(--dv)", color: "var(--muted)" }}
              >
                <p style={{ margin: 0, maxWidth: "none" }}>
                  <b style={{ color: "var(--text)" }}>Challenge:</b>{" "}
                  {cs.challenge}
                </p>
                <p style={{ margin: 0, maxWidth: "none" }}>
                  <b style={{ color: "var(--text)" }}>Strategy:</b>{" "}
                  {cs.strategy}
                </p>
                <p style={{ margin: 0, maxWidth: "none" }}>
                  <b style={{ color: "var(--text)" }}>Deliverables:</b>{" "}
                  {cs.deliverables.join(" · ")}
                </p>
                <p style={{ margin: 0, maxWidth: "none" }}>
                  <b style={{ color: "var(--tt)" }}>Value:</b>{" "}
                  {cs.results}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                {cs.relatedCapabilities.map((rc) => (
                  <Link
                    key={rc.href}
                    href={rc.href}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium border"
                    style={{
                      background: "var(--chip)",
                      borderColor: "var(--dv)",
                      color: "var(--tt)",
                    }}
                  >
                    {rc.title} →
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="smn-stmt smn-rv">
          Good work is measured by the problem solved—not inflated vanity numbers.
        </p>
      </Section>

      <FinalCTA />
    </main>
  );
}
