"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { SmnIcon } from "../smn/SmnIcons";
import { PillButton, Section } from "../smn/SmnPrimitives";
import { CAPABILITY_PILLARS } from "../../lib/smnData";

export default function CapabilitiesWheelSection() {
  const ringRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const stateRef = useRef({
    ang: 0,
    vel: 0,
    drag: false,
    lx: 0,
    moved: 0,
    hov: false,
    goal: null,
    Rr: 260,
    step: 60,
  });

  useEffect(() => {
    const ring = ringRef.current;
    const stg = stageRef.current;
    if (!ring || !stg) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = cardRefs.current.filter(Boolean);
    const n = items.length;
    const step = 360 / n;
    let rafId = 0;

    const setup = () => {
      const w = window.innerWidth < 700 ? 220 : 260;
      const Rr = Math.round(w / 2 / Math.tan(Math.PI / n)) + 24;
      stateRef.current.Rr = Rr;
      stateRef.current.step = step;
      ring.style.setProperty("--w", `${w}px`);
      items.forEach((el, i) => {
        el.style.transform = `rotateY(${i * step}deg) translateZ(${Rr}px)`;
      });
    };

    const paint = () => {
      const { ang, Rr } = stateRef.current;
      ring.style.transform = `translateZ(${-Rr}px) rotateY(${ang}deg)`;
      items.forEach((el, i) => {
        const a = (((i * step + ang) % 360) + 360) % 360;
        const f = (Math.cos((a * Math.PI) / 180) + 1) / 2;
        el.style.opacity = (0.22 + 0.78 * f).toFixed(2);
        el.style.pointerEvents = f > 0.6 ? "auto" : "none";
        el.style.filter =
          f > 0.9 ? "none" : `blur(${((1 - f) * 2.2).toFixed(1)}px)`;
      });
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const s = stateRef.current;
      if (s.goal !== null) {
        s.ang += (s.goal - s.ang) * 0.12;
        if (Math.abs(s.goal - s.ang) < 0.05) {
          s.ang = s.goal;
          s.goal = null;
        }
      } else if (!s.drag) {
        if (Math.abs(s.vel) > 0.01) {
          s.ang += s.vel;
          s.vel *= 0.94;
        } else if (!s.hov && !rm.matches) {
          s.ang -= 0.14;
        }
      }
      paint();
    };

    setup();
    paint();
    rafId = requestAnimationFrame(loop);
    window.addEventListener("resize", setup);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setup);
    };
  }, []);

  const rotateBy = (dir) => {
    const s = stateRef.current;
    s.goal = Math.round((s.ang + dir * s.step) / s.step) * s.step;
  };

  return (
    <Section
      id="capabilities"
      title="The Right Capabilities. Built Around Your Business."
      lead="We bring together the strategic, creative and technical capabilities required to solve business challenges and support your next stage of growth."
    >
      {/* Interactive 3D Perspective Capability Wheel */}
      <div className="smn-whl smn-rv">
        <div
          ref={stageRef}
          className="smn-wst"
          role="region"
          aria-label="Capabilities wheel. Drag to rotate."
          onPointerDown={(e) => {
            const s = stateRef.current;
            s.drag = true;
            s.lx = e.clientX;
            s.moved = 0;
            s.vel = 0;
            s.goal = null;
          }}
          onPointerMove={(e) => {
            const s = stateRef.current;
            if (!s.drag) return;
            const dx = e.clientX - s.lx;
            s.lx = e.clientX;
            s.moved += Math.abs(dx);
            s.ang += dx * 0.4;
            s.vel = dx * 0.4;
          }}
          onPointerUp={() => {
            stateRef.current.drag = false;
          }}
          onPointerCancel={() => {
            stateRef.current.drag = false;
          }}
          onPointerLeave={() => {
            stateRef.current.drag = false;
            stateRef.current.hov = false;
          }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") stateRef.current.hov = true;
          }}
          onClickCapture={(e) => {
            if (stateRef.current.moved > 6) {
              e.preventDefault();
              stateRef.current.moved = 0;
            }
          }}
        >
          <div ref={ringRef} className="smn-wring">
            {CAPABILITY_PILLARS.map((cap, i) => (
              <Link
                key={cap.slug}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={`/capabilities/${cap.slug}`}
                className="smn-wc3"
                draggable={false}
                onFocus={() => {
                  const s = stateRef.current;
                  const k = Math.round((s.ang + i * s.step) / 360);
                  s.goal = -i * s.step + 360 * k;
                }}
              >
                <span className="smn-ic" style={{ width: 44, height: 44 }}>
                  <SmnIcon name={cap.iconKey} />
                </span>
                <h3>{cap.title}</h3>
                <p>{cap.shortDesc}</p>
                <span className="smn-more" style={{ marginTop: 6 }}>
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="smn-wbt">
          <button
            type="button"
            aria-label="Previous capability"
            onClick={() => rotateBy(1)}
          >
            <SmnIcon name="prev" />
          </button>
          <button
            type="button"
            aria-label="Next capability"
            onClick={() => rotateBy(-1)}
          >
            <SmnIcon name="next" />
          </button>
        </div>
      </div>

      {/* Explicit Official 6-Pillar Directory Chips */}
      <div className="smn-sv smn-rv" style={{ marginTop: 28 }}>
        {CAPABILITY_PILLARS.map((cap) => (
          <Link
            key={cap.slug}
            href={`/capabilities/${cap.slug}`}
            className="smn-svc smn-glass hover:scale-[1.02] transition-transform"
          >
            <SmnIcon name={cap.iconKey} />
            <span>{cap.title}</span>
          </Link>
        ))}
      </div>

      <div className="smn-cta smn-rv" style={{ marginTop: 34 }}>
        <PillButton href="/capabilities" variant="secondary">
          Explore All Capabilities
        </PillButton>
      </div>
    </Section>
  );
}
