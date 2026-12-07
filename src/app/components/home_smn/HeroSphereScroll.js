"use client";

import React, { useEffect, useRef } from "react";
import { PillButton } from "../smn/SmnPrimitives";
import { BRAND } from "../../lib/smnData";

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function HeroSphereScroll() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const hintRef = useRef(null);
  const capRef = useRef(null);

  useEffect(() => {
    const h = containerRef.current;
    const cv = canvasRef.current;
    const l1 = layer1Ref.current;
    const l2 = layer2Ref.current;
    const hint = hintRef.current;
    const cap = capRef.current;
    if (!h || !cv || !l1 || !l2 || !hint || !cap) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (rm.matches) return;

    const cx = cv.getContext("2d");
    if (!cx) return;

    const count = window.innerWidth < 700 ? 900 : 1700;
    const pts = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      pts.push({
        sx: Math.cos(th) * r,
        sy: y,
        sz: Math.sin(th) * r,
        ax: Math.random(),
        ay: Math.random(),
        ph: Math.random() * 6.28,
        k: i % 5,
      });
    }

    let W = 0;
    let H = 0;
    let D = 1;
    const size = () => {
      D = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * D;
      cv.height = H * D;
    };
    size();
    window.addEventListener("resize", size);

    let cur = 0;
    let c0 = "#0097B2";
    let c1 = "#5fd3e6";
    let fc = 0;
    let rafId = 0;

    const frame = (t) => {
      rafId = requestAnimationFrame(frame);
      const r = h.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;

      if (fc++ % 45 === 0) {
        const cs = getComputedStyle(document.documentElement);
        c0 = cs.getPropertyValue("--teal").trim() || c0;
        c1 = cs.getPropertyValue("--tt").trim() || c1;
      }

      const denom = Math.max(1, h.offsetHeight - window.innerHeight);
      const tp = Math.min(1, Math.max(0, -r.top / denom));
      cur += (tp - cur) * 0.1;
      const p = cur;
      const f = smoothstep(0.14, 0.44, p) * (1 - smoothstep(0.66, 0.9, p));

      cx.setTransform(D, 0, 0, D, 0, 0);
      cx.clearRect(0, 0, W, H);

      const R0 = Math.min(W, H) * (W < 700 ? 0.34 : 0.3);
      const ang = t * 0.00032 + p * 4.4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      for (const q of pts) {
        const x0 = q.ax * W + Math.sin(t * 0.0004 + q.ph) * 16;
        const y0 = q.ay * H + Math.cos(t * 0.00035 + q.ph) * 16;
        const x1 = q.sx * ca + q.sz * sa;
        const z = -q.sx * sa + q.sz * ca;
        const pr = 1 / (1 - z * 0.32);
        const X = W / 2 + x1 * R0 * pr;
        const Y = H / 2 + q.sy * R0 * pr;
        const dp = (z + 1) / 2;

        const x = x0 + (X - x0) * f;
        const y = y0 + (Y - y0) * f;
        const s = (1.5 + dp * 2.3 * f + (1 - f) * 0.8) * (W < 700 ? 0.9 : 1);

        cx.globalAlpha = 0.16 + (1 - f) * 0.06 + f * (0.2 + 0.65 * dp);
        cx.fillStyle = q.k ? c0 : c1;
        cx.fillRect(x, y, s, s);
      }
      cx.globalAlpha = 1;

      const a1 = 1 - smoothstep(0.05, 0.22, p);
      const a2 = smoothstep(0.76, 0.92, p);

      l1.style.opacity = a1;
      l1.style.transform = `translateY(${-smoothstep(0, 0.3, p) * 50}px) scale(${
        1 - smoothstep(0, 0.3, p) * 0.04
      })`;
      l1.style.pointerEvents = a1 > 0.3 ? "auto" : "none";

      l2.style.opacity = a2;
      l2.style.transform = `translateY(${(1 - a2) * 40}px)`;
      l2.style.pointerEvents = a2 > 0.3 ? "auto" : "none";

      hint.style.opacity = 1 - smoothstep(0.02, 0.1, p);
      cap.style.opacity =
        smoothstep(0.3, 0.4, p) * (1 - smoothstep(0.58, 0.68, p));
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <header ref={containerRef} className="smn-herox" id="herox">
      <div className="smn-stk">
        <canvas ref={canvasRef} aria-hidden="true" />

        {/* Primary Hero Stage */}
        <div ref={layer1Ref} className="smn-hl">
          <p className="smn-eb">{BRAND.tagline}</p>
          <h1>
            Make Every Part of Your <span className="smn-t">Business</span> Work{" "}
            <span className="smn-t">Towards Growth.</span>
          </h1>
          <p className="smn-s">{BRAND.heroSummary}</p>
          <div className="smn-cta">
            <PillButton href="/contact" variant="primary">
              Start a Growth Conversation
            </PillButton>
            <PillButton href="/capabilities" variant="secondary">
              Explore Our Capabilities
            </PillButton>
          </div>
          <div className="smn-trio">
            <span className="smn-glass">Business-First Strategy</span>
            <span className="smn-glass">Connected Marketing &amp; Technology</span>
            <span className="smn-glass">Measurable Growth &amp; Performance</span>
          </div>
        </div>

        <p ref={capRef} className="smn-sphcap" style={{ opacity: 0 }} aria-hidden="true">
          Strategy · Marketing · Technology · Growth
        </p>

        {/* Scroll-Revealed Second Hero Statement */}
        <div
          ref={layer2Ref}
          className="smn-hl"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p className="smn-eb">One connected growth system</p>
          <h2>
            We Build <span className="smn-t">Growth Engines,</span> Not Just Ads.
          </h2>
          <p className="smn-s">
            {BRAND.signature}
          </p>
          <div className="smn-cta">
            <PillButton href="/capabilities" variant="primary">
              Explore Capabilities
            </PillButton>
            <PillButton href="/how-we-grow" variant="secondary">
              Explore How We Grow
            </PillButton>
          </div>
        </div>

        <p ref={hintRef} className="smn-scrollhint" aria-hidden="true">
          Scroll to continue ↓
        </p>
      </div>
    </header>
  );
}
