import React from "react";
import Link from "next/link";
import { BRAND, CAPABILITY_PILLARS } from "../lib/smnData";

const CLOUDS = [
  [-10, 70, 18, 0],
  [28, 62, 22, -6],
  [58, 76, 26, -3],
  [84, 56, 20, -9],
  [8, 52, 24, -12],
];

const WISPS = [
  [12, 9, 0],
  [30, 11, -3],
  [48, 8, -5],
  [66, 12, -2],
  [82, 10, -7],
  [92, 9, -4],
];

export default function Footer() {
  return (
    <footer className="smn-foot">
      {/* Smoky Atmospheric Clouds */}
      <div className="smn-smoke" aria-hidden="true">
        {CLOUDS.map(([l, w, d, dl], i) => (
          <i
            key={`cl-${i}`}
            className="smn-cl"
            style={{ "--l": `${l}%`, "--w": `${w}%`, "--d": `${d}s`, "--dl": `${dl}s` }}
          />
        ))}
        {WISPS.map(([l, d, dl], i) => (
          <i
            key={`wp-${i}`}
            className="smn-wp"
            style={{ "--l": `${l}%`, "--d": `${d}s`, "--dl": `${dl}s` }}
          />
        ))}
      </div>

      <div className="smn-wrap">
        <div className="smn-fcard smn-glass">
          {/* Brand Summary */}
          <div className="smn-fbrand">
            <img src="/images/logo.png" alt="SM NextGen" width={52} height={52} />
            <b className="smn-fn">{BRAND.name}</b>
            <p className="smn-fp">{BRAND.positioning}</p>
          </div>

          {/* 4-Column Navigation */}
          <div className="smn-fgrid">
            <div>
              <b>Explore</b>
              <Link href="/">Home</Link>
              <Link href="/company/about">About Us</Link>
              <Link href="/how-we-grow">How We Grow</Link>
              <Link href="/capabilities">Capabilities</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/our-work">Our Work</Link>
              <Link href="/tools">Growth Tools</Link>
              <Link href="/insights">Insights</Link>
              <Link href="/growth-os">Growth OS (Product)</Link>
            </div>

            <div>
              <b>Growth Capabilities</b>
              {CAPABILITY_PILLARS.map((pillar) => (
                <Link key={pillar.slug} href={`/capabilities/${pillar.slug}`}>
                  {pillar.title}
                </Link>
              ))}
            </div>

            <div>
              <b>Connect</b>
              <Link href="/contact">Start a Growth Conversation</Link>
              <Link href="/how-we-grow/growth-diagnostic">Growth Diagnostic</Link>
              <Link href="/how-we-grow/engagements">Growth Engagements</Link>
              {BRAND.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </a>
              ))}
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>

            <div>
              <b>Location &amp; Legal</b>
              <span>{BRAND.location}</span>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              <Link href="/company/philosophy">Our Philosophy</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </div>
          </div>

          {/* Bottom Legal & Signature */}
          <div className="smn-fb2">
            <span>© {new Date().getFullYear()} SM NextGen. All rights reserved.</span>
            <span>{BRAND.signature}</span>
          </div>
        </div>

        {/* Oversized Vertically Faded Footer Wordmark */}
        <div className="smn-mark" aria-hidden="true">
          SMNextGen
        </div>
      </div>
    </footer>
  );
}
