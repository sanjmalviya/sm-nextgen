"use client";

import React, { useState } from "react";
import {
  GlassCard,
  PageHero,
  Section,
} from "../components/smn/SmnPrimitives";
import { BRAND, CAPABILITY_PILLARS } from "../lib/smnData";
import { trackMetaConversion } from "../lib/metaTracking";

export function ContactFormClient() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    supportArea: "",
    challenge: "",
    consent: false,
  });
  const [status, setStatus] = useState(
    "Opens pre-filled in WhatsApp (or your email app) for review before sending."
  );

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setStatus("Please fill in Full Name, Work Email, and Phone / WhatsApp.");
      return false;
    }
    if (!form.consent) {
      setStatus("Please accept the privacy consent checkbox before sending.");
      return false;
    }
    return true;
  };

  const buildMessage = () =>
    [
      "Hi SM NextGen, I would like to start a growth conversation.",
      `Full Name: ${form.fullName.trim()}`,
      `Work Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      form.company.trim() && `Company: ${form.company.trim()}`,
      form.supportArea && `Objective: ${form.supportArea}`,
      form.challenge.trim() && `Message: ${form.challenge.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    trackMetaConversion({
      eventName: "Lead",
      email: form.email.trim(),
      phone: form.phone.trim(),
      customData: {
        content_name: form.supportArea || "Contact Form",
        lead_channel: "whatsapp",
      },
    });
    const url = `https://wa.me/917073538077?text=${encodeURIComponent(buildMessage())}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setStatus(
      win
        ? "WhatsApp opened with your message ready to send."
        : "Popup blocked. Please use the Email button or direct WhatsApp link below."
    );
  };

  const handleMailSubmit = () => {
    if (!validate()) return;
    trackMetaConversion({
      eventName: "Lead",
      email: form.email.trim(),
      phone: form.phone.trim(),
      customData: {
        content_name: form.supportArea || "Contact Form",
        lead_channel: "email",
      },
    });
    const subject = encodeURIComponent("SM NextGen - Growth Conversation Request");
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app opened with your message ready to send.");
  };

  return (
    <main id="main" className="relative z-[1]">
      <PageHero
        breadcrumbs={[{ label: "Let's Talk" }]}
        eyebrow="Let's Talk"
        title="Start a Growth Conversation."
        lead="Tell us about your business goals and what feels stuck. We will map the clearest next steps together."
      />

      <Section>
        {/* Short, Clean Contact Form First (Mobile & Desktop) */}
        <div className="smn-final smn-glass smn-rv max-w-3xl mx-auto">
          <h2>Quick Enquiry</h2>
          <p className="smn-l" style={{ marginBottom: 18 }}>
            Send a brief note in under a minute.
          </p>

          <form className="smn-form" onSubmit={handleWhatsAppSubmit} noValidate>
            <label>
              Full Name *
              <input
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={form.fullName}
                onChange={onChange}
                className="smn-input"
                placeholder="Your name"
              />
            </label>

            <label>
              Work Email *
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                className="smn-input"
                placeholder="you@company.com"
              />
            </label>

            <label>
              Phone / WhatsApp *
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={onChange}
                className="smn-input"
                placeholder="+91 ..."
              />
            </label>

            <label>
              Company
              <input
                name="company"
                type="text"
                autoComplete="organization"
                value={form.company}
                onChange={onChange}
                className="smn-input"
                placeholder="Company or brand"
              />
            </label>

            <label className="f">
              Area of Support
              <select
                name="supportArea"
                value={form.supportArea}
                onChange={onChange}
                className="smn-input"
              >
                <option value="">Select capability or goal</option>
                {CAPABILITY_PILLARS.map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title}
                  </option>
                ))}
                <option value="Growth OS (Software Product)">
                  Growth OS (Google Business Profile Product)
                </option>
                <option value="Growth Diagnostic & Audit">
                  Growth Diagnostic &amp; Audit
                </option>
              </select>
            </label>

            <label className="f">
              Brief Message
              <textarea
                name="challenge"
                rows={3}
                value={form.challenge}
                onChange={onChange}
                className="smn-input"
                placeholder="What would you like to improve first?"
              />
            </label>

            <label className="f flex items-start gap-2.5 cursor-pointer" style={{ display: "flex" }}>
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={onChange}
                className="mt-1 w-4 h-4 accent-[#0097B2]"
              />
              <span className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                I consent to SM NextGen responding to this enquiry per our{" "}
                <a href="/privacy-policy" style={{ color: "var(--tt)", textDecoration: "underline" }}>
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            <button type="submit" className="smn-btn smn-b1 f">
              Send via WhatsApp
            </button>
            <button
              type="button"
              onClick={handleMailSubmit}
              className="smn-btn smn-b2 f"
            >
              Send by Email Instead
            </button>
          </form>

          <p className="smn-note mt-4" role="status" aria-live="polite">
            {status}
          </p>
        </div>

        {/* Direct Contact Cards Below Form (Mobile & Desktop) */}
        <div className="smn-g3" style={{ marginTop: 42 }}>
          <GlassCard
            iconKey="mail"
            title="Email"
            description={BRAND.email}
            href={`mailto:${BRAND.email}`}
            moreText="Send email →"
          />
          <GlassCard
            iconKey="phone"
            title="Phone"
            description={BRAND.phone}
            href={BRAND.phoneHref}
            moreText="Call directly →"
          />
          <GlassCard
            iconKey="whatsapp"
            title="WhatsApp"
            description="Message us directly on WhatsApp"
            href={BRAND.whatsappUrl}
            moreText="Open WhatsApp →"
          />
          <GlassCard
            iconKey="pin"
            title="Location"
            description={BRAND.location}
          />
        </div>
      </Section>
    </main>
  );
}

export default ContactFormClient;
