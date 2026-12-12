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

    const count = window.innerWidth < 700 ? 700 : 1400;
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
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    const onPointer = (e) => {
      if (!W || !H) return;
      tmx = (e.clientX / W - 0.5) * 2;
      tmy = (e.clientY / H - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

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
    let c1 = "#4DD1E8";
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
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      const p = cur;
      const f = smoothstep(0.1, 0.44, p) * (1 - smoothstep(0.68, 0.92, p));

      cx.setTransform(D, 0, 0, D, 0, 0);
      cx.clearRect(0, 0, W, H);

      const cxMid = W / 2 + mx * 22 * (1 - f * 0.4);
      const cyMid = H / 2 + my * 16 * (1 - f * 0.4);
      const R0 = Math.min(W, H) * (W < 700 ? 0.36 : 0.31);
      const ang = t * 0.00038 + p * 4.4 + mx * 0.35;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      // Motion-graphic ambient orbital rings & pulse wave behind hero
      const pulse = (Math.sin(t * 0.0018) + 1) * 0.5;
      cx.save();
      cx.strokeStyle = c0;
      cx.lineWidth = 1.2;
      cx.globalAlpha = 0.08 + f * 0.14;
      cx.setLineDash([6, 8]);
      cx.beginPath();
      cx.ellipse(
        cxMid,
        cyMid,
        R0 * (1.28 + pulse * 0.06),
        R0 * (1.28 + pulse * 0.06),
        t * 0.00018,
        0,
        Math.PI * 2
      );
      cx.stroke();

      cx.globalAlpha = 0.06 + f * 0.1;
      cx.setLineDash([3, 10]);
      cx.beginPath();
      cx.ellipse(
        cxMid,
        cyMid,
        R0 * (1.58 - pulse * 0.04),
        R0 * (0.72 + f * 0.45),
        -0.28 + t * 0.00012,
        0,
        Math.PI * 2
      );
      cx.stroke();
      cx.setLineDash([]);

      // Orbiting signal satellites on outer rings
      for (let m = 0; m < 4; m++) {
        const oa = t * 0.00045 * (m % 2 === 0 ? 1 : -0.8) + (m * Math.PI) / 2;
        const ox = cxMid + Math.cos(oa) * R0 * 1.28;
        const oy = cyMid + Math.sin(oa) * R0 * 1.28;
        cx.globalAlpha = 0.28 + f * 0.38;
        cx.fillStyle = m % 2 === 0 ? c0 : c1;
        cx.beginPath();
        cx.arc(ox, oy, 3.2, 0, Math.PI * 2);
        cx.fill();
        cx.globalAlpha = 0.14;
        cx.beginPath();
        cx.arc(ox, oy, 7.5 + pulse * 3, 0, Math.PI * 2);
        cx.fill();
      }
      cx.restore();

      const fgNodes = [];
      for (let i = 0; i < pts.length; i++) {
        const q = pts[i];
        const x0 =
          q.ax * W + Math.sin(t * 0.00045 + q.ph) * 20 + mx * (8 + q.k * 3);
        const y0 =
          q.ay * H + Math.cos(t * 0.00038 + q.ph) * 20 + my * (8 + q.k * 2);
        const x1 = q.sx * ca + q.sz * sa;
        const z = -q.sx * sa + q.sz * ca;
        const pr = 1 / (1 - z * 0.34);
        const X = cxMid + x1 * R0 * pr;
        const Y = cyMid + q.sy * R0 * pr;
        const dp = (z + 1) / 2;

        const x = x0 + (X - x0) * f;
        const y = y0 + (Y - y0) * f;
        const s =
          (1.6 + dp * 2.5 * f + (1 - f) * 0.9) * (W < 700 ? 0.9 : 1);

        cx.globalAlpha = 0.18 + (1 - f) * 0.09 + f * (0.22 + 0.65 * dp);
        cx.fillStyle = q.k ? c0 : c1;
        cx.beginPath();
        cx.arc(x, y, s * 0.65, 0, Math.PI * 2);
        cx.fill();

        if (i % 18 === 0 && dp > 0.35) {
          fgNodes.push([x, y]);
        }
      }

      // Connect foreground constellation nodes with crisp faint vectors
      cx.strokeStyle = c0;
      cx.lineWidth = 0.8;
      for (let i = 0; i < fgNodes.length; i++) {
        for (let j = i + 1; j < fgNodes.length; j++) {
          const d = Math.hypot(
            fgNodes[i][0] - fgNodes[j][0],
            fgNodes[i][1] - fgNodes[j][1]
          );
          if (d < (W < 700 ? 85 : 125)) {
            cx.globalAlpha = (1 - d / 125) * (0.14 + f * 0.22);
            cx.beginPath();
            cx.moveTo(fgNodes[i][0], fgNodes[i][1]);
            cx.lineTo(fgNodes[j][0], fgNodes[j][1]);
            cx.stroke();
          }
        }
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
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <header ref={containerRef} className="smn-herox" id="herox">
      <div className="smn-stk">
        <canvas ref={canvasRef} aria-hidden="true" />

        {/* Subtle Architectural Motion-Graphic Rings */}
        <div className="smn-hero-aura" aria-hidden="true">
          <span className="smn-h-ring smn-h-r1" />
          <span className="smn-h-ring smn-h-r2" />
        </div>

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
          <div className="smn-trio smn-hero-trio">
            <span className="smn-glass"><i className="smn-tdot" aria-hidden="true" />Business-First Strategy</span>
            <span className="smn-glass"><i className="smn-tdot" aria-hidden="true" />Connected Marketing &amp; Technology</span>
            <span className="smn-glass"><i className="smn-tdot" aria-hidden="true" />Measurable Growth &amp; Performance</span>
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
