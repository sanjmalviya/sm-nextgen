"use client";

import React, { useEffect, useRef, useState } from "react";
import { SmnIcon } from "../smn/SmnIcons";

const DECK_CARDS = [
  {
    id: "strategy",
    titleBar: "strategy",
    heading: "Strategy & Positioning",
    content: (
      <div className="smn-pl smn-pl-live">
        <b style={{ "--i": 0 }}>Research</b>
        <b style={{ "--i": 1 }}>Positioning</b>
        <b style={{ "--i": 2 }}>Go-to-market</b>
        <b style={{ "--i": 3 }}>Roadmap</b>
      </div>
    ),
  },
  {
    id: "marketing",
    titleBar: "marketing · sample",
    heading: "Marketing & Demand",
    content: (
      <div className="smn-bars smn-bars-live">
        <i style={{ "--i": 0, height: "34%" }} />
        <i style={{ "--i": 1, height: "50%" }} />
        <i style={{ "--i": 2, height: "42%" }} />
        <i style={{ "--i": 3, height: "68%" }} />
        <i style={{ "--i": 4, height: "60%" }} />
        <i style={{ "--i": 5, height: "90%" }} />
      </div>
    ),
  },
  {
    id: "conversion",
    titleBar: "conversion · sample",
    heading: "Conversion",
    content: (
      <div className="smn-fun smn-fun-live">
        <i data-l="Visitors" style={{ "--i": 0, width: "100%" }} />
        <i data-l="Enquiries" style={{ "--i": 1, width: "74%" }} />
        <i data-l="Conversations" style={{ "--i": 2, width: "50%" }} />
        <i data-l="Customers" style={{ "--i": 3, width: "32%" }} />
      </div>
    ),
  },
  {
    id: "insights",
    titleBar: "insights · sample",
    heading: "Data & Intelligence",
    content: (
      <svg className="smn-spark" viewBox="0 0 300 96" preserveAspectRatio="none">
        <path
          className="smn-ar"
          d="M0 80C40 70 60 50 100 56S170 30 210 34 270 12 300 8V96H0z"
          style={{ fill: "var(--chip)" }}
        />
        <path
          className="smn-ln"
          pathLength="100"
          d="M0 80C40 70 60 50 100 56S170 30 210 34 270 12 300 8"
          fill="none"
          style={{ stroke: "var(--teal)" }}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="294" cy="9" r="4" className="smn-dm hot" />
        <circle cx="294" cy="9" r="4" className="smn-pg" />
      </svg>
    ),
  },
];

function computeCardLayout(vw) {
  if (vw >= 1160) {
    // Wide desktop: 4 cards across cleanly with 18px breathing gap & zero overlap
    return {
      mode: "desktop",
      cw: 266,
      x: [-426, -142, 142, 426],
      y: [6, 26, 6, 26],
      r: [-1.5, 1, -1, 1.5],
      stageHeight: 310,
      ds: 1.24,
    };
  }
  if (vw >= 700) {
    // Tablet / Laptop: balanced 2x2 bento grid spread with zero overlap
    const cw = Math.min(310, Math.floor((vw - 92) / 2));
    const hx = Math.round(cw / 2 + 12);
    return {
      mode: "tablet",
      cw,
      x: [-hx, hx, -hx, hx],
      y: [0, 0, 232, 232],
      r: [-1.2, 1.2, 1.2, -1.2],
      stageHeight: 472,
      ds: 1.08,
    };
  }
  // Mobile: full-width vertical non-overlapping cascade (cards max ~182px)
  const cw = Math.min(338, Math.max(260, vw - 44));
  return {
    mode: "mobile",
    cw,
    x: [0, 0, 0, 0],
    y: [0, 178, 348, 550],
    r: [0, 0, 0, 0],
    stageHeight: 720,
    ds: 1,
  };
}

export default function StackedWindowsSection() {
  const stackRef = useRef(null);
  const stageRef = useRef(null);
  const [ord, setOrd] = useState([0, 1, 2, 3]);
  const [flippingIdx, setFlippingIdx] = useState(-1);
  const [fanned, setFanned] = useState(false);
  const [layout, setLayout] = useState(() => computeCardLayout(1280));

  const curPRef = useRef(0);
  const tgtPRef = useRef(0);
  const visRef = useRef(false);
  const hovRef = useRef(false);
  const lastManualRef = useRef(0);
  const pointerStartXRef = useRef(null);

  // Scroll fan-out physics & responsive coordinates
  useEffect(() => {
    const s = stackRef.current;
    const st = stageRef.current;
    if (!s || !st) return;

    let rafId = 0;

    const lay = () => {
      setLayout(computeCardLayout(window.innerWidth));
      s.style.setProperty("--k", "1");
    };

    const step = () => {
      rafId = 0;
      curPRef.current += (tgtPRef.current - curPRef.current) * 0.16;
      if (Math.abs(tgtPRef.current - curPRef.current) < 0.001) {
        curPRef.current = tgtPRef.current;
      }
      s.style.setProperty("--p", curPRef.current.toFixed(4));
      setFanned(curPRef.current > 0.12);
      if (curPRef.current !== tgtPRef.current) {
        rafId = requestAnimationFrame(step);
      }
    };

    const meas = () => {
      const r = s.getBoundingClientRect();
      const t = Math.max(1, s.offsetHeight - window.innerHeight);
      visRef.current = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.3;
      tgtPRef.current = Math.min(1, Math.max(0, (-r.top / t) * 1.6));
      if (!rafId) rafId = requestAnimationFrame(step);
    };

    s.style.setProperty("--p", "0");
    lay();
    meas();

    const onResize = () => {
      lay();
      meas();
    };
    window.addEventListener("scroll", meas, { passive: true });
    document.addEventListener("scroll", meas, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", meas);
      document.removeEventListener("scroll", meas);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const triggerFlip = (idx) => {
    setFlippingIdx(-1);
    requestAnimationFrame(() => setFlippingIdx(idx));
    setTimeout(() => setFlippingIdx(-1), 950);
  };

  const fwd = (manual = true) => {
    if (manual) lastManualRef.current = Date.now();
    setOrd((prev) => {
      const top = prev.indexOf(0);
      triggerFlip(top);
      return prev.map((o) => (o === 0 ? 3 : o - 1));
    });
  };

  const back = (manual = true) => {
    if (manual) lastManualRef.current = Date.now();
    setOrd((prev) => {
      const bottom = prev.indexOf(3);
      triggerFlip(bottom);
      return prev.map((o) => (o === 3 ? 0 : o + 1));
    });
  };

  const bring = (i) => {
    if (fanned) return;
    lastManualRef.current = Date.now();
    setOrd((prev) => {
      const k = prev[i];
      if (k === 0) return prev;
      triggerFlip(i);
      return prev.map((o) => (o - k + 4) % 4);
    });
  };

  // Gentle auto-cycle when stacked & visible
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tm = setInterval(() => {
      if (
        visRef.current &&
        curPRef.current < 0.12 &&
        !hovRef.current &&
        !rm.matches &&
        !document.hidden &&
        Date.now() - lastManualRef.current > 6000
      ) {
        fwd(false);
      }
    }, 3200);
    return () => clearInterval(tm);
  }, []);

  return (
    <section ref={stackRef} id="stack" className="smn-stack">
      <div className="smn-sticky">
        <div className="smn-wrap">
          <h2 className="smn-h2">Your Business. One Connected Growth View.</h2>
          <p className="smn-lead" style={{ marginBottom: 0 }}>
            See how your marketing, customer acquisition and business performance connect.
          </p>
          <p className="smn-note">Illustrative preview, not live client data.</p>

          <div
            ref={stageRef}
            className={`smn-stage ${fanned ? "fan" : ""}`}
            style={{
              height: `${layout.stageHeight}px`,
              "--cw": `${layout.cw}px`,
              "--ds": layout.ds,
            }}
            tabIndex={0}
            aria-label="Growth cards. Use arrow keys or click to change the top card."
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") fwd(true);
              if (e.key === "ArrowLeft") back(true);
            }}
            onPointerEnter={() => {
              hovRef.current = true;
            }}
            onPointerLeave={() => {
              hovRef.current = false;
            }}
            onPointerDown={(e) => {
              pointerStartXRef.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (
                pointerStartXRef.current !== null &&
                Math.abs(e.clientX - pointerStartXRef.current) > 45 &&
                !fanned
              ) {
                if (e.clientX < pointerStartXRef.current) fwd(true);
                else back(true);
              }
              pointerStartXRef.current = null;
            }}
          >
            {DECK_CARDS.map((card, i) => (
              <div
                key={card.id}
                className="smn-win"
                style={{
                  "--i": i,
                  "--x": layout.x[i],
                  "--y": layout.y[i],
                  "--r": layout.r[i],
                  "--z": 10 - ord[i],
                }}
                onClick={() => bring(i)}
              >
                <div
                  className={`smn-wi smn-glass ${flippingIdx === i ? "fl" : ""}`}
                  style={{ "--o": ord[i] }}
                >
                  <div className="smn-tb">
                    <i />
                    <i />
                    <i />
                    <span>{card.titleBar}</span>
                  </div>
                  <div className="smn-wb">
                    <h3>{card.heading}</h3>
                    {card.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="smn-dk">
            <button
              type="button"
              aria-label="Previous card"
              onClick={() => back(true)}
            >
              <SmnIcon name="prev" />
            </button>
            <button
              type="button"
              aria-label="Next card"
              onClick={() => fwd(true)}
            >
              <SmnIcon name="next" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
