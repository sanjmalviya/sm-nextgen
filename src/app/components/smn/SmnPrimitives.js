"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { SmnIcon } from "./SmnIcons";
import { BRAND } from "../../lib/smnData";

export function Watermark({ iconKey = "target" }) {
  return (
    <span className="smn-wm" aria-hidden="true">
      <SmnIcon name={iconKey} />
    </span>
  );
}

export function PillButton({
  href,
  children,
  variant = "primary",
  mini = false,
  external = false,
  className = "",
  onClick,
  type = "button",
  ...rest
}) {
  const cls = `smn-btn ${variant === "primary" ? "smn-b1" : "smn-b2"} ${
    mini ? "smn-mini" : ""
  } ${className}`.trim();

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={cls}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          onClick={onClick}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export function GlassCard({
  iconKey = "target",
  title,
  description,
  href,
  badge,
  moreText,
  extra,
  className = "",
  children,
}) {
  const inner = (
    <>
      <Watermark iconKey={iconKey} />
      <div className="smn-ic">
        <SmnIcon name={iconKey} />
      </div>
      {badge && <span className="smn-bd">{badge}</span>}
      {title && <h3>{title}</h3>}
      {description && <p>{description}</p>}
      {children}
      {extra}
      {moreText && <span className="smn-more">{moreText}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`smn-card smn-glass smn-rv block ${className}`}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={`smn-card smn-glass smn-rv ${className}`}>
      {inner}
    </div>
  );
}

export function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center justify-center flex-wrap gap-1.5 text-xs mb-5"
      style={{ color: "var(--muted)" }}
    >
      <Link href="/" className="hover:underline">
        Home
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          {item.href && idx < items.length - 1 ? (
            <Link href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ) : (
            <span style={{ color: "var(--tt)", fontWeight: 500 }}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs = [],
  trio = [],
  actions,
  children,
}) {
  return (
    <header className="smn-ph">
      <div className="smn-wrap">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && <p className="smn-eb">{eyebrow}</p>}
        <h1 className="smn-h1">{title}</h1>
        {lead && <p className="smn-lead">{lead}</p>}
        {actions && <div className="smn-cta">{actions}</div>}
        {trio.length > 0 && (
          <div className="smn-trio">
            {trio.map((t) => (
              <span key={t} className="smn-glass">
                {t}
              </span>
            ))}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

export function Section({ title, lead, children, id, className = "" }) {
  return (
    <section id={id} className={`smn-sec ${className}`}>
      <div className="smn-wrap">
        {title && <h2 className="smn-h2 smn-rv">{title}</h2>}
        {lead && <p className="smn-lead smn-rv">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function FlowChips({ items = [], activeIdx = -1, hrefMap }) {
  return (
    <div className="smn-flow smn-rv">
      {items.map((item, idx) => {
        const label = typeof item === "string" ? item : item.label;
        const href = typeof item === "object" ? item.href : hrefMap?.[item];
        const isActive = idx === activeIdx;
        return (
          <React.Fragment key={label}>
            {idx > 0 && <em>→</em>}
            {href ? (
              <Link href={href} className={`smn-glass ${isActive ? "on" : ""}`}>
                {label}
              </Link>
            ) : (
              <b className={`smn-glass ${isActive ? "on" : ""}`}>{label}</b>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function FaqAccordion({ faqs = [], title = "Frequently Asked Questions" }) {
  const [openIdx, setOpenIdx] = useState(0);
  if (!faqs.length) return null;

  return (
    <Section title={title} lead="Clear answers grounded in how we actually work.">
      <div className="max-w-3xl mx-auto grid gap-3 text-left">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="smn-glass overflow-hidden" style={{ padding: 0 }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-0"
                style={{ color: "var(--text)" }}
              >
                <span className="font-semibold text-[15.5px]">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  style={{ color: "var(--tt)" }}
                />
              </button>
              {isOpen && (
                <div
                  className="px-6 pb-5 pt-1 text-[14.5px] leading-relaxed border-t"
                  style={{ color: "var(--muted)", borderColor: "var(--dv)" }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function FinalCTA({
  title = "Let’s Grow Your Business the Smart Way.",
  description = "Whether you want to strengthen your brand, generate more demand, improve conversions, build better technology or automate your operations, let’s understand your business and identify the right next steps.",
  primaryLabel = "Start a Growth Conversation",
  primaryHref = "/contact",
}) {
  return (
    <section className="smn-sec">
      <div className="smn-wrap">
        <div className="smn-final smn-glass smn-rv">
          <Watermark iconKey="chat" />
          <div className="smn-ic" style={{ marginBottom: 18 }}>
            <SmnIcon name="chat" />
          </div>
          <h2>{title}</h2>
          <p className="smn-l">{description}</p>
          <div className="smn-cta" style={{ marginTop: 0 }}>
            <PillButton href={primaryHref} variant="primary">
              {primaryLabel}
            </PillButton>
            <PillButton href={BRAND.whatsappUrl} variant="secondary" external>
              WhatsApp Direct
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
