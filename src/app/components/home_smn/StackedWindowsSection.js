"use client";

import React, { useEffect, useRef, useState } from "react";
import { SmnIcon } from "../smn/SmnIcons";

const DECK_CARDS = [
  {
    id: "strategy",
    titleBar: "strategy",
    heading: "Strategy & Positioning",
    content: (
      <div className="smn-pl">
        <b>Research</b>
        <b>Positioning</b>
        <b>Go-to-market</b>
        <b>Roadmap</b>
      </div>
    ),
  },
  {
    id: "marketing",
    titleBar: "marketing · sample",
    heading: "Marketing & Demand",
    content: (
      <div className="smn-bars">
        <i style={{ height: "30%" }} />
        <i style={{ height: "48%" }} />
        <i style={{ height: "40%" }} />
        <i style={{ height: "68%" }} />
        <i style={{ height: "60%" }} />
        <i style={{ height: "88%" }} />
      </div>
    ),
  },
  {
    id: "conversion",
    titleBar: "conversion · sample",
    heading: "Conversion",
    content: (
      <div className="smn-fun">
        <i data-l="Visitors" style={{ width: "100%" }} />
        <i data-l="Enquiries" style={{ width: "72%" }} />
        <i data-l="Conversations" style={{ width: "48%" }} />
        <i data-l="Customers" style={{ width: "30%" }} />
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
          d="M0 80C40 70 60 50 100 56S170 30 210 34 270 12 300 8"
          fill="none"
          style={{ stroke: "var(--teal)" }}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M0 80C40 70 60 50 100 56S170 30 210 34 270 12 300 8V96H0z"
          style={{ fill: "var(--chip)" }}
        />
      </svg>
    ),
  },
];

const DESKTOP_LAYOUT = { x: [-330, -110, 110, 330], y: [20, 70, 20, 70], r: [-5, -1.5, 2, 5] };
const MOBILE_LAYOUT = { x: [-14, 14, -14, 14], y: [0, 66, 132, 198], r: [-2, 1.5, -1.5, 2] };

export default function StackedWindowsSection() {
  const stackRef = useRef(null);
  const stageRef = useRef(null);
  const [ord, setOrd] = useState([0, 1, 2, 3]);
  const [flippingIdx, setFlippingIdx] = useState(-1);
  const [fanned, setFanned] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
      const m = window.innerWidth < 700;
      setIsMobile(m);
      s.style.setProperty(
        "--k",
        m ? "1" : Math.min(1, (window.innerWidth - 48) / 1120).toFixed(3)
      );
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
            {DECK_CARDS.map((card, i) => {
              const layout = isMobile ? MOBILE_LAYOUT : DESKTOP_LAYOUT;
              return (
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
              );
            })}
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
