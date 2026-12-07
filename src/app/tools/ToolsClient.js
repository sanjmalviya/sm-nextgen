"use client";

import React, { useState, useMemo } from "react";
import {
  FinalCTA,
  PageHero,
  PillButton,
  Section,
  Watermark,
} from "../components/smn/SmnPrimitives";
import { SmnIcon } from "../components/smn/SmnIcons";

export default function ToolsClient() {
  // 1. ROAS Calculator
  const [roasRev, setRoasRev] = useState("");
  const [roasSpend, setRoasSpend] = useState("");
  const roasOut = useMemo(() => {
    const a = parseFloat(roasRev);
    const b = parseFloat(roasSpend);
    if (a >= 0 && b > 0) return `${(a / b).toFixed(2)}x`;
    return null;
  }, [roasRev, roasSpend]);

  // 2. CAC Calculator
  const [cacSpend, setCacSpend] = useState("");
  const [cacWon, setCacWon] = useState("");
  const cacOut = useMemo(() => {
    const a = parseFloat(cacSpend);
    const b = parseFloat(cacWon);
    if (a >= 0 && b > 0) {
      return `₹${(a / b).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
    }
    return null;
  }, [cacSpend, cacWon]);

  // 3. Profit Margin & Break-Even ROAS Calculator
  const [salePrice, setSalePrice] = useState("");
  const [unitCost, setUnitCost] = useState("");
  const marginMetrics = useMemo(() => {
    const p = parseFloat(salePrice);
    const c = parseFloat(unitCost);
    if (p > 0 && c >= 0 && p >= c) {
      const marginPct = ((p - c) / p) * 100;
      const breakEvenRoas = marginPct > 0 ? 100 / marginPct : 0;
      return {
        marginPct: `${marginPct.toFixed(1)}%`,
        breakEven: breakEvenRoas > 0 ? `${breakEvenRoas.toFixed(2)}x` : "—",
      };
    }
    return null;
  }, [salePrice, unitCost]);

  // 4. UTM Builder
  const [utmUrl, setUtmUrl] = useState("");
  const [utmSource, setUtmSource] = useState("");
  const [utmMedium, setUtmMedium] = useState("");
  const [utmCampaign, setUtmCampaign] = useState("");
  const [copied, setCopied] = useState(false);

  const builtUtm = useMemo(() => {
    if (!utmUrl.trim()) return { url: "", error: "" };
    try {
      const u = new URL(utmUrl.trim());
      if (utmSource.trim()) u.searchParams.set("utm_source", utmSource.trim());
      if (utmMedium.trim()) u.searchParams.set("utm_medium", utmMedium.trim());
      if (utmCampaign.trim()) u.searchParams.set("utm_campaign", utmCampaign.trim());
      return { url: u.toString(), error: "" };
    } catch {
      return { url: "", error: "Enter a full URL starting with https://" };
    }
  }, [utmUrl, utmSource, utmMedium, utmCampaign]);

  const handleCopyUtm = async () => {
    if (!builtUtm.url) return;
    try {
      await navigator.clipboard.writeText(builtUtm.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Growth Tools" }]}
        eyebrow="Growth Tools"
        title="Simple Tools for Smarter Growth Decisions."
        lead="Quick calculators for the unit economics behind your marketing. All results are calculated directly in your browser strictly from the numbers you enter—not guaranteed business outcomes."
        actions={
          <PillButton href="/how-we-grow/growth-diagnostic" variant="primary">
            Explore Growth Diagnostic
          </PillButton>
        }
      />

      <Section
        title="Working Unit Economics &amp; Tracking Tools"
        lead="Verified interactive calculators maintained cleanly inside SM NextGen."
      >
        <div className="smn-g3 wide">
          {/* Tool 1: ROAS Calculator */}
          <div className="smn-card smn-glass smn-rv" style={{ textAlign: "left" }}>
            <Watermark iconKey="trend" />
            <div className="smn-ic" style={{ marginLeft: 0 }}>
              <SmnIcon name="trend" />
            </div>
            <h3>ROAS Calculator</h3>
            <p>Revenue earned per ₹1 of ad spend, using the two numbers you enter.</p>
            <div className="grid gap-2.5 mt-4">
              <label className="grid gap-1 text-xs font-medium">
                Revenue from ads (₹)
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  className="smn-input"
                  value={roasRev}
                  onChange={(e) => setRoasRev(e.target.value)}
                  placeholder="e.g. 100000"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                Ad spend (₹)
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  className="smn-input"
                  value={roasSpend}
                  onChange={(e) => setRoasSpend(e.target.value)}
                  placeholder="e.g. 25000"
                />
              </label>
            </div>
            <div className="smn-out" aria-live="polite">
              {roasOut ? (
                <>
                  {roasOut}
                  <small>revenue per ₹1 of ad spend</small>
                </>
              ) : (
                "—"
              )}
            </div>
          </div>

          {/* Tool 2: CAC Calculator */}
          <div className="smn-card smn-glass smn-rv" style={{ textAlign: "left" }}>
            <Watermark iconKey="users" />
            <div className="smn-ic" style={{ marginLeft: 0 }}>
              <SmnIcon name="users" />
            </div>
            <h3>CAC Calculator</h3>
            <p>Average cost to acquire one new customer, using spend and customers won.</p>
            <div className="grid gap-2.5 mt-4">
              <label className="grid gap-1 text-xs font-medium">
                Total acquisition spend (₹)
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  className="smn-input"
                  value={cacSpend}
                  onChange={(e) => setCacSpend(e.target.value)}
                  placeholder="e.g. 50000"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                New customers won
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  className="smn-input"
                  value={cacWon}
                  onChange={(e) => setCacWon(e.target.value)}
                  placeholder="e.g. 25"
                />
              </label>
            </div>
            <div className="smn-out" aria-live="polite">
              {cacOut ? (
                <>
                  {cacOut}
                  <small>average cost to acquire one customer</small>
                </>
              ) : (
                "—"
              )}
            </div>
          </div>

          {/* Tool 3: Profit Margin & Break-Even ROAS */}
          <div className="smn-card smn-glass smn-rv" style={{ textAlign: "left" }}>
            <Watermark iconKey="chart" />
            <div className="smn-ic" style={{ marginLeft: 0 }}>
              <SmnIcon name="chart" />
            </div>
            <h3>Margin &amp; Break-Even ROAS</h3>
            <p>Estimate gross margin % and the minimum ROAS required to break even on ad spend.</p>
            <div className="grid gap-2.5 mt-4">
              <label className="grid gap-1 text-xs font-medium">
                Average Order Value / Price (₹)
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  className="smn-input"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value)}
                  placeholder="e.g. 2000"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                Direct Product &amp; Fulfilment Cost (₹)
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  className="smn-input"
                  value={unitCost}
                  onChange={(e) => setUnitCost(e.target.value)}
                  placeholder="e.g. 900"
                />
              </label>
            </div>
            <div className="smn-out" aria-live="polite">
              {marginMetrics ? (
                <>
                  {marginMetrics.breakEven} break-even
                  <small>Gross margin: {marginMetrics.marginPct}</small>
                </>
              ) : (
                "—"
              )}
            </div>
          </div>

          {/* Tool 4: UTM Link Builder */}
          <div className="smn-card smn-glass smn-rv" style={{ textAlign: "left" }}>
            <Watermark iconKey="link" />
            <div className="smn-ic" style={{ marginLeft: 0 }}>
              <SmnIcon name="link" />
            </div>
            <h3>UTM Builder</h3>
            <p>Add campaign tracking parameters to any link so you can measure traffic sources cleanly.</p>
            <div className="grid gap-2.5 mt-4">
              <label className="grid gap-1 text-xs font-medium">
                Page URL
                <input
                  type="url"
                  className="smn-input"
                  value={utmUrl}
                  onChange={(e) => setUtmUrl(e.target.value)}
                  placeholder="https://www.smnextgen.com/"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                Source (e.g. instagram)
                <input
                  type="text"
                  className="smn-input"
                  value={utmSource}
                  onChange={(e) => setUtmSource(e.target.value)}
                  placeholder="instagram"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                Medium (e.g. social)
                <input
                  type="text"
                  className="smn-input"
                  value={utmMedium}
                  onChange={(e) => setUtmMedium(e.target.value)}
                  placeholder="social"
                />
              </label>
              <label className="grid gap-1 text-xs font-medium">
                Campaign Name
                <input
                  type="text"
                  className="smn-input"
                  value={utmCampaign}
                  onChange={(e) => setUtmCampaign(e.target.value)}
                  placeholder="growth_q4"
                />
              </label>
            </div>
            <div className="smn-out small" aria-live="polite">
              {builtUtm.url || builtUtm.error || "—"}
            </div>
            <button
              type="button"
              onClick={handleCopyUtm}
              disabled={!builtUtm.url}
              className="smn-btn smn-b2 smn-mini mt-3"
            >
              {copied ? "Copied Link" : "Copy Link"}
            </button>
          </div>
        </div>
      </Section>

      <FinalCTA />
    </main>
  );
}
