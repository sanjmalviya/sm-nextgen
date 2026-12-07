"use client";

import React, { useState } from "react";
import { SmnIcon } from "../smn/SmnIcons";
import { FlowChips, PillButton, Section } from "../smn/SmnPrimitives";
import {
  CAPABILITY_PILLARS,
  GROWTH_JOURNEY,
  OPERATING_DIMENSIONS,
} from "../../lib/smnData";

export default function ConnectedGrowthSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = CAPABILITY_PILLARS[selectedIdx];

  return (
    <Section
      id="growth-system"
      title="One Business. Connected Growth Systems."
      lead="We connect the essential parts of your business into one coordinated growth approach. Every business starts from a different point, so we begin by understanding yours."
    >
      {/* Official Connected Growth Journey Flow */}
      <FlowChips items={GROWTH_JOURNEY} />

      {/* Four Operating Dimensions (ATTRACT / CONVERT / RETAIN / MEASURE & OPTIMIZE) */}
      <div className="smn-trio" style={{ marginTop: 22 }}>
        {OPERATING_DIMENSIONS.map((dim) => (
          <span
            key={dim.code}
            className="smn-glass"
            title={dim.desc}
            style={{ fontSize: "12.5px", letterSpacing: "0.06em" }}
          >
            <strong style={{ color: "var(--tt)" }}>{dim.code}</strong>
          </span>
        ))}
      </div>

      {/* Interactive 6-Node Orbital Diagram */}
      <div className="smn-arch smn-rv">
        <div className="smn-aring" role="group" aria-label="Growth system nodes">
          {CAPABILITY_PILLARS.map((c, i) => (
            <span
              key={`sp-${c.slug}`}
              className="smn-sp"
              style={{ "--a": `${i * 60}deg` }}
            />
          ))}
          {CAPABILITY_PILLARS.map((c, i) => {
            const isSelected = selectedIdx === i;
            return (
              <button
                key={c.slug}
                type="button"
                className={`smn-an ${isSelected ? "on" : ""}`}
                style={{ "--a": `${i * 60}deg` }}
                aria-label={c.title}
                aria-pressed={isSelected}
                onClick={() => setSelectedIdx(i)}
              >
                <SmnIcon name={c.iconKey} />
              </button>
            );
          })}
          <div className="smn-acore smn-glass">
            <img src="/images/logo.png" alt="SM NextGen Core" />
          </div>
        </div>

        {/* Live Detail Card for Selected Node */}
        <div className="smn-apanel smn-glass" aria-live="polite">
          <p className="smn-eb" style={{ marginBottom: 6 }}>
            Node 0{selectedIdx + 1} · {current.nodeLabel}
          </p>
          <h3>{current.title}</h3>
          <p>{current.longDesc}</p>
          <div className="smn-pl">
            {current.pills.slice(0, 4).map((p) => (
              <b key={p}>{p}</b>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <PillButton href={`/capabilities/${current.slug}`} variant="primary">
              Explore {current.nodeLabel} →
            </PillButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
