"use client";

import React, { useEffect, useRef, useState } from "react";
import { SmnIcon } from "../smn/SmnIcons";
import { METHODOLOGY_STAGES } from "../../lib/smnData";

export default function MethodologyCycleSection({ showHeading = true }) {
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);
  const pauseUntilRef = useRef(0);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tm = setInterval(() => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (
        Date.now() > pauseUntilRef.current &&
        !document.hidden &&
        !rm.matches &&
        r.top < window.innerHeight &&
        r.bottom > 0
      ) {
        setActive((prev) => (prev + 1) % METHODOLOGY_STAGES.length);
      }
    }, 4200);
    return () => clearInterval(tm);
  }, []);

  const pick = (idx) => {
    pauseUntilRef.current = Date.now() + 12000;
    setActive(idx);
  };

  const posStyle = (i, radius = 30) => {
    const a = (i * 60 * Math.PI) / 180;
    return {
      left: `${(50 + radius * Math.sin(a)).toFixed(2)}%`,
      top: `${(50 - radius * Math.cos(a)).toFixed(2)}%`,
    };
  };

  const stage = METHODOLOGY_STAGES[active];

  return (
    <div
      ref={wrapRef}
      className="smn-cyc smn-rv"
      onPointerEnter={() => {
        pauseUntilRef.current = Infinity;
      }}
      onPointerLeave={() => {
        pauseUntilRef.current = Date.now() + 2000;
      }}
    >
      {/* Stage Tabs */}
      <div className="smn-cyt" role="tablist" aria-label="Six-step growth process">
        {METHODOLOGY_STAGES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={active === i ? "on" : ""}
            onClick={() => pick(i)}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Left Copy + Right Dot-Matrix Circular Visualizer */}
      <div className="smn-cyb">
        <div className="smn-cyx" aria-live="polite">
          {showHeading && (
            <p className="smn-eb" style={{ marginBottom: 12 }}>
              Stage {stage.num} · {stage.name}
            </p>
          )}
          <h3>{stage.headline}</h3>
          <p>{stage.shortDesc}</p>
          <p className="smn-fo">
            <b>Focus:</b> {stage.focus}
          </p>
        </div>

        <div className="smn-cyp" aria-hidden="true">
          {METHODOLOGY_STAGES.map((s, i) => (
            <button
              key={s.name}
              type="button"
              tabIndex={-1}
              className={`smn-cc ${active === i ? "on" : ""}`}
              style={posStyle(i)}
              onClick={() => pick(i)}
            >
              <SmnIcon name={s.iconKey} />
              <span>{s.name}</span>
            </button>
          ))}

          {METHODOLOGY_STAGES.map((s, i) => (
            <svg
              key={`arr-${s.name}`}
              className="smn-ca"
              viewBox="0 0 24 24"
              style={{
                ...posStyle(i + 0.5),
                "--a": `${i * 60 + 30}deg`,
              }}
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
