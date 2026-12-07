"use client";

import React, { useEffect, useRef } from "react";

export default function LivingBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const cx = cv.getContext("2d");
    if (!cx) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0;
    let H = 0;
    let nodes = [];
    let col = "#0097B2";
    let fc = 0;
    let rafId = 0;

    const seed = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      const count = Math.min(52, Math.floor((W * H) / 24000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      }));
    };

    const draw = () => {
      if (fc++ % 40 === 0) {
        const computed = getComputedStyle(document.documentElement)
          .getPropertyValue("--teal")
          .trim();
        if (computed) col = computed;
      }

      cx.clearRect(0, 0, W, H);
      cx.fillStyle = col;
      cx.strokeStyle = col;

      for (const a of nodes) {
        if (!rm.matches) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1;
          if (a.y < 0 || a.y > H) a.vy *= -1;
        }
        cx.globalAlpha = 0.5;
        cx.beginPath();
        cx.arc(a.x, a.y, 2, 0, Math.PI * 2);
        cx.fill();
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(
            nodes[i].x - nodes[j].x,
            nodes[i].y - nodes[j].y
          );
          if (d < 150) {
            cx.globalAlpha = (1 - d / 150) * 0.3;
            cx.beginPath();
            cx.moveTo(nodes[i].x, nodes[i].y);
            cx.lineTo(nodes[j].x, nodes[j].y);
            cx.stroke();
          }
        }
      }

      if (!rm.matches && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onResize = () => {
      seed();
      if (rm.matches) draw();
    };

    const onVisibility = () => {
      if (!document.hidden && !rm.matches) {
        cancelAnimationFrame(rafId);
        draw();
      }
    };

    seed();
    draw();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="smn-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="smn-gridbg" />
      <div className="smn-orb smn-o1" />
      <div className="smn-orb smn-o2" />
      <div className="smn-orb smn-o3" />
    </div>
  );
}
