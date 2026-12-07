"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SmnIcon } from "../smn/SmnIcons";
import { Section } from "../smn/SmnPrimitives";
import { CAPABILITY_PILLARS } from "../../lib/smnData";

const SHORT_WORDS = [
  "Strategy",
  "Marketing",
  "Experience",
  "Conversion",
  "Automation",
  "Intelligence",
];

const OFFSETS = [
  [-190, -96, -6, 1.1],
  [170, -84, 5, 0.7],
  [-120, 92, 4, 0.9],
  [150, 100, -4, 0.6],
];

export default function TangibleHoverZone() {
  const zoneRef = useRef(null);
  const linkRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [anchorPos, setAnchorPos] = useState({ cx: 0, cy: 0, width: 800 });
  const [parallax, setParallax] = useState({ dx: 0, dy: 0 });
  const [visible, setVisible] = useState(false);

  const showFor = (idx) => {
    const z = zoneRef.current;
    const link = linkRefs.current[idx];
    if (!z || !link) return;
    const a = link.getBoundingClientRect();
    const zr = z.getBoundingClientRect();
    setAnchorPos({
      cx: a.left + a.width / 2 - zr.left,
      cy: a.top + a.height / 2 - zr.top,
      width: zr.width,
    });
    setActiveIdx(idx);
    setVisible(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  };

  const hideAll = () => {
    setActiveIdx(-1);
    setVisible(false);
    setParallax({ dx: 0, dy: 0 });
  };

  const activeCap = activeIdx >= 0 ? CAPABILITY_PILLARS[activeIdx] : null;

  return (
    <Section
      title="Growth, Made Tangible."
      lead="Hover over a word to see what sits behind it. On touch screens, tap it."
    >
      <div
        ref={zoneRef}
        className="smn-hvz smn-rv"
        onPointerLeave={hideAll}
        onPointerMove={(e) => {
          if (activeIdx < 0 || !zoneRef.current) return;
          const zr = zoneRef.current.getBoundingClientRect();
          setParallax({
            dx: (e.clientX - zr.left - anchorPos.cx) / zr.width,
            dy: (e.clientY - zr.top - anchorPos.cy) / 160,
          });
        }}
      >
        {/* Floating Parallax Chips / Dots / Icons */}
        <div className="smn-hvl" aria-hidden="true">
          {activeCap &&
            [
              { type: "chip", text: activeCap.pills[0] },
              { type: "dots", text: "" },
              { type: "icon", iconKey: activeCap.iconKey },
              { type: "chip", text: activeCap.pills[1] || activeCap.pills[0] },
            ].map((item, k) => {
              const o = OFFSETS[k];
              const left = Math.max(
                80,
                Math.min(anchorPos.width - 80, anchorPos.cx + o[0])
              );
              const top = anchorPos.cy + o[1];
              const depth = o[3];
              return (
                <div
                  key={`${activeIdx}-${k}`}
                  className={`smn-ob smn-ob-${item.type} ${visible ? "on" : ""}`}
                  style={{
                    left: `${left}px`,
                    top: `${top}px`,
                    "--r": `${o[2]}deg`,
                    transitionDelay: `${k * 60}ms`,
                    translate: `${parallax.dx * 60 * depth}px ${parallax.dy * 14 * depth}px`,
                  }}
                >
                  {item.type === "chip" && (
                    <>
                      <i />
                      {item.text}
                    </>
                  )}
                  {item.type === "icon" && <SmnIcon name={item.iconKey} />}
                </div>
              );
            })}
        </div>

        <h3 className="smn-hvh">
          {SHORT_WORDS.map((word, i) => (
            <React.Fragment key={word}>
              {i > 0 && <span>·</span>}
              <Link
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                href={`/capabilities/${CAPABILITY_PILLARS[i].slug}`}
                className={activeIdx >= 0 && activeIdx !== i ? "dim" : ""}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") showFor(i);
                }}
                onFocus={() => showFor(i)}
                onBlur={hideAll}
                onClick={(e) => {
                  if (
                    window.matchMedia("(hover: none)").matches &&
                    activeIdx !== i
                  ) {
                    e.preventDefault();
                    showFor(i);
                  }
                }}
              >
                {word}
              </Link>
            </React.Fragment>
          ))}
        </h3>
      </div>
    </Section>
  );
}
