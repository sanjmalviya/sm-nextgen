"use client";

import React, { useState } from "react";
import { formatINR } from "../lib/osData";

export function SparklineSvg({ data = [], positive = true }) {
  if (!data || data.length < 2) return null;
  const w = 88;
  const h = 28;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - 3 - ((v - min) / range) * (h - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const color = positive ? "#0097B2" : "#DC5656";
  const areaPts = `0,${h} ${pts} ${w},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`spark-${positive ? "up" : "dn"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPts} fill={`url(#spark-${positive ? "up" : "dn"})`} />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

export function RevenueLeadsDualChart({ series, currency = "INR" }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const labels = series?.labels || ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const rev = series?.revenue || [315000, 342000, 368000, 412000, 446000, 485000];
  const leads = series?.leads || [195, 218, 236, 264, 289, 312];

  const W = 600;
  const H = 220;
  const padL = 54;
  const padR = 40;
  const padT = 18;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxRev = Math.max(...rev, 1) * 1.12;
  const maxLeads = Math.max(...leads, 1) * 1.15;

  const revPts = rev.map((v, i) => {
    const x = padL + (i / Math.max(1, labels.length - 1)) * plotW;
    const y = padT + plotH - (v / maxRev) * plotH;
    return { x, y, v };
  });

  const leadPts = leads.map((v, i) => {
    const x = padL + (i / Math.max(1, labels.length - 1)) * plotW;
    const y = padT + plotH - (v / maxLeads) * plotH;
    return { x, y, v };
  });

  const revPoly = revPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const leadPoly = leadPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const revArea = `${padL},${padT + plotH} ${revPoly} ${padL + plotW},${padT + plotH}`;

  return (
    <div className="relative w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#172B3A]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0097B2]" />
            Revenue ({currency === "USD" ? "$" : "₹"})
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#172B3A]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0B2545]" />
            Qualified Leads
          </span>
        </div>
        {hoverIdx !== null && (
          <div className="px-2.5 py-1 rounded-lg bg-[#E6F6F9] text-[#0B2545] font-semibold">
            {labels[hoverIdx]}: {formatINR(rev[hoverIdx], currency)} · {leads[hoverIdx]} leads
          </div>
        )}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-56 overflow-visible" role="img" aria-label="Revenue and Lead Growth Trend Chart">
        <defs>
          <linearGradient id="gosRevFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0097B2" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0097B2" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
          const y = padT + plotH - t * plotH;
          const labelVal = Math.round((maxRev * t) / 1000);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={padL + plotW} y2={y} stroke="#EEF3F6" strokeWidth="1" />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#718096">
                {currency === "USD" ? `$${Math.round(labelVal / 83)}k` : `₹${labelVal}k`}
              </text>
            </g>
          );
        })}

        <polygon points={revArea} fill="url(#gosRevFill)" />
        <polyline fill="none" stroke="#0097B2" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" points={revPoly} />
        <polyline fill="none" stroke="#0B2545" strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" strokeLinejoin="round" points={leadPoly} />

        {labels.map((lbl, i) => {
          const rp = revPts[i];
          const lp = leadPts[i];
          const isHov = hoverIdx === i;
          return (
            <g
              key={lbl}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIdx(i)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              {isHov && (
                <line x1={rp.x} y1={padT} x2={rp.x} y2={padT + plotH} stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
              )}
              <circle cx={rp.x} cy={rp.y} r={isHov ? 5.5 : 4} fill="#FFFFFF" stroke="#0097B2" strokeWidth="2.5" />
              <circle cx={lp.x} cy={lp.y} r={isHov ? 5 : 3.5} fill="#0B2545" />
              <text x={rp.x} y={H - 6} textAnchor="middle" fontSize="11" fontWeight={isHov ? "700" : "500"} fill={isHov ? "#0B2545" : "#718096"}>
                {lbl}
              </text>
              <rect x={rp.x - plotW / (labels.length * 2)} y={padT} width={plotW / labels.length} height={plotH} fill="transparent" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ChannelPerformanceChart({ channels = [], currency = "INR" }) {
  const maxVal = Math.max(...channels.map((c) => Math.max(c.spend, c.revenue)), 1);

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs text-[#718096]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#172B3A]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#0B2545]" />
            Ad Spend
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#172B3A]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#0097B2]" />
            Attributed Revenue
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {channels.map((c) => {
          const revW = Math.max(8, Math.round((c.revenue / maxVal) * 100));
          const spendW = Math.max(4, Math.round((c.spend / maxVal) * 100));
          return (
            <div key={c.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B2545]">{c.name}</span>
                <span className="text-[#718096]">
                  Spend <strong className="text-[#0B2545]">{formatINR(c.spend, currency)}</strong> · Rev{" "}
                  <strong className="text-[#0097B2]">{formatINR(c.revenue, currency)}</strong>
                </span>
              </div>
              <div className="space-y-1">
                <div className="w-full h-2.5 rounded-full bg-[#F5F9FB] overflow-hidden">
                  <div className="h-full rounded-full bg-[#0097B2] transition-all duration-500" style={{ width: `${revW}%` }} />
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#F5F9FB] overflow-hidden">
                  <div className="h-full rounded-full bg-[#0B2545] transition-all duration-500" style={{ width: `${spendW}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SourceBreakdownDonut({ channels = [], currency = "INR" }) {
  const palette = ["#0097B2", "#0B2545", "#16A36A", "#E9A23B"];
  const total = channels.reduce((s, c) => s + (c.revenue || 0), 0) || 1;
  const r = 52;
  const circ = 2 * Math.PI * r;
  let acc = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 140 140" className="w-36 h-36 -rotate-90" role="img" aria-label="Revenue by channel breakdown">
          <circle cx="70" cy="70" r={r} fill="none" stroke="#E5EDF1" strokeWidth="18" />
          {channels.map((c, idx) => {
            const frac = (c.revenue || 0) / total;
            const dash = frac * circ;
            const offset = -acc * circ;
            acc += frac;
            return (
              <circle
                key={c.name}
                cx="70"
                cy="70"
                r={r}
                fill="none"
                stroke={palette[idx % palette.length]}
                strokeWidth="18"
                strokeDasharray={`${dash} ${circ - dash}`}
                strokeDashoffset={offset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#718096]">Total</span>
          <span className="text-xs font-bold text-[#0B2545]">{formatINR(total, currency)}</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2">
        {channels.map((c, idx) => {
          const pct = Math.round(((c.revenue || 0) / total) * 100);
          return (
            <div key={c.name} className="flex items-center justify-between text-xs py-1 border-b border-[#F5F9FB] last:border-0">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: palette[idx % palette.length] }} />
                <span className="font-medium text-[#172B3A]">{c.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#718096]">{pct}%</span>
                <span className="font-semibold text-[#0B2545]">{formatINR(c.revenue, currency)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
