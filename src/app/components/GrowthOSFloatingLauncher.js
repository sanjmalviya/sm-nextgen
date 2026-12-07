"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { SmnIcon } from "./smn/SmnIcons";
import { BRAND } from "../lib/smnData";

// Verified website Knowledge Base (matches SM NextGen official strategy & reference KB)
const WEBSITE_KB = [
  [
    ["hello", "hi", "hey", "namaste", "good morning"],
    "Hello! What would you like to know about SM NextGen?",
    [],
  ],
  [
    ["what do you do", "what is sm nextgen", "who are you", "services", "capabilit", "offer", "pillar"],
    "SM NextGen is your Complete Business Growth Partner. We connect strategy, marketing, technology and AI through six capability pillars: Growth Strategy & Positioning, Marketing & Demand Generation, Conversion & Digital Experience, AI & Business Automation, Data & Intelligence, and Business Operations & Support.",
    [["All capabilities", "/capabilities"]],
  ],
  [
    ["strategy", "positioning", "competitor", "roadmap", "research"],
    "Growth Strategy & Positioning covers business growth strategy, market and competitor research, brand positioning, customer and offer strategy, and growth audits and roadmaps.",
    [["Growth Strategy & Positioning", "/capabilities/growth-strategy-positioning"]],
  ],
  [
    ["seo", "marketing", "advertis", "social media", "content", "lead generation", "leads", "performance marketing", "email"],
    "Marketing & Demand Generation includes SEO, performance advertising, social media marketing, content marketing, lead generation systems, and email and WhatsApp marketing.",
    [["Marketing & Demand Generation", "/capabilities/marketing-demand-generation"]],
  ],
  [
    ["website", "web design", "ecommerce", "e-commerce", "landing page", "branding", "ui/ux", "design", "conversion", "funnel", "follow-up", "cro", "customer journey"],
    "Conversion & Digital Experience covers websites, e-commerce platforms, landing pages, sales funnel optimization, UI/UX design, conversion optimization, and lead follow-up workflows.",
    [["Conversion & Digital Experience", "/capabilities/conversion-digital-experience"]],
  ],
  [
    ["automation", "automate", "chatbot", "crm", "workflow", "ai", "whatsapp"],
    "AI & Business Automation includes AI business workflows, WhatsApp automation, conversational assistants, lead routing and qualification, and CRM workflow integrations.",
    [["AI & Business Automation", "/capabilities/ai-business-automation"]],
  ],
  [
    ["analytics", "dashboard", "roas", "roi", "attribution", "reporting", "intelligence", "data"],
    "Data & Intelligence covers marketing analytics, performance dashboards, acquisition economics analysis, attribution, and business intelligence.",
    [
      ["Data & Intelligence", "/capabilities/data-intelligence"],
      ["Growth Tools", "/tools"],
    ],
  ],
  [
    ["gst", "tax", "accounting", "compliance", "registration", "business setup", "operations"],
    "Business Operations & Support coordinates business setup, GST, accounting and compliance requirements through qualified professionals and partners.",
    [["Business Operations & Support", "/capabilities/business-operations-support"]],
  ],
  [
    ["process", "how do you work", "how does it work", "steps", "methodology", "discover", "diagnose", "approach", "how we grow"],
    "Our six-step methodology is Discover → Diagnose → Strategize → Build → Optimize → Scale. We understand your business first, diagnose bottlenecks, create a prioritized roadmap, build, optimize, and scale what works.",
    [
      ["How We Grow", "/how-we-grow"],
      ["Our Six-Step Process", "/how-we-grow/process"],
    ],
  ],
  [
    ["growth os", "google business", "business profile", "gbp", "review", "growth score", "software", "product"],
    "Growth OS is our separate proprietary SaaS product, initially focused on Google Business Profile Growth (Connect → Audit → Score → Prioritize → Act → Measure). It includes profile audits, insights, Growth Score recommendations, review management, and AI-assisted review replies; action tracking is in development.",
    [["Explore Growth OS", "/growth-os"]],
  ],
  [
    ["industr", "sector", "healthcare", "clinic", "real estate", "education", "d2c", "hospitality", "travel", "manufactur", "professional services", "b2b"],
    "We evaluate engagements across B2B & SaaS, D2C & E-commerce, Healthcare, Hospitality & Travel, Real Estate, Education, Manufacturing, and Professional Services.",
    [["Industries We Serve", "/industries"]],
  ],
  [
    ["case study", "case studies", "our work", "portfolio", "client", "apna", "loanwala", "tbh", "homestay", "example"],
    "We showcase client work with Apna Loanwala (loan consultancy) and TBH Events (event management), alongside clearly labelled concept work such as CK Homestay.",
    [["Our Work", "/our-work"]],
  ],
  [
    ["tool", "calculator", "utm", "cac"],
    "Our Growth Tools page provides practical calculators including a ROAS Calculator, CAC Calculator, and UTM Link Builder.",
    [["Growth Tools", "/tools"]],
  ],
  [
    ["price", "cost", "pricing", "fee", "quote", "budget", "package", "engagement"],
    "Every engagement is scoped around your business objectives and starting point across five models: Growth Diagnostic & Audit, Growth Project Sprint, Comprehensive Growth Partnership, Enterprise Growth Systems, and Executive Advisory.",
    [
      ["Growth Engagements", "/how-we-grow/engagements"],
      ["Let's Talk", "/contact"],
    ],
  ],
  [
    ["guarantee", "promise", "result", "ranking"],
    "We do not guarantee revenue, search rankings, or returns. We focus on clear strategy, connected execution, and measurable improvements grounded in real evidence.",
    [],
  ],
  [
    ["contact", "email", "phone", "call", "whatsapp", "reach", "talk", "address", "location", "where", "udaipur"],
    "You can reach SM NextGen at info@smnextgen.com or +91 70735 38077 (phone & WhatsApp). We are based in Udaipur, Rajasthan, India.",
    [
      ["WhatsApp Direct", BRAND.whatsappUrl],
      ["Contact Page", "/contact"],
    ],
  ],
];

function matchWebsiteKB(query) {
  const t = query.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const entry of WEBSITE_KB) {
    let score = 0;
    for (const kw of entry[0]) {
      const hit = kw.length < 4 ? new RegExp(`\\b${kw}\\b`).test(t) : t.includes(kw);
      if (hit) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return bestScore >= 3 ? best : null;
}

const QUICK_QUESTIONS = [
  "What do you do?",
  "How does your process work?",
  "Tell me about Growth OS",
  "Which industries do you serve?",
  "Growth Engagements",
  "How can I contact you?",
];

export default function GrowthOSFloatingLauncher() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "b",
      text: "Hi! I’m the SM NextGen Assistant. Ask me about our six capability pillars, process, Growth OS, industries, or how to get in touch.",
      links: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const sendQuestion = (q) => {
    const clean = (q || "").trim();
    if (!clean || typing) return;
    setMessages((prev) => [...prev, { id: Date.now(), sender: "u", text: clean, links: [] }]);
    setInput("");
    setTyping(true);

    const match = matchWebsiteKB(clean);
    setTimeout(() => {
      setTyping(false);
      if (match) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, sender: "b", text: match[1], links: match[2] },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "b",
            text: "I’m not sure about that one yet. For an accurate answer tailored to your business, reach our team on WhatsApp or use the contact page.",
            links: [
              ["WhatsApp Direct", BRAND.whatsappUrl],
              ["Contact Form", "/contact"],
            ],
          },
        ]);
      }
    }, 350);
  };

  return (
    <>
      {/* Floating Dock (Assistant + WhatsApp + Phone) */}
      <div className={`smn-fab print:hidden ${open ? "hidden-fab" : ""}`}>
        <button
          className="smn-botl"
          type="button"
          aria-label="Open SM NextGen assistant"
          aria-expanded={open}
          aria-controls="smn-bot-panel"
          onClick={() => setOpen(true)}
        >
          <SmnIcon name="bot" />
          <i className="smn-pingr" aria-hidden="true" />
        </button>

        <a
          className="smn-fab-link smn-glass"
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          style={{ color: "#25D366" }}
        >
          <SmnIcon name="whatsapp" />
        </a>

        <a
          className="smn-fab-link smn-glass"
          href={BRAND.phoneHref}
          aria-label="Call SM NextGen"
        >
          <SmnIcon name="phone" />
        </a>
      </div>

      {/* Glass Assistant Panel */}
      <section
        id="smn-bot-panel"
        className={`smn-botp smn-glass print:hidden ${open ? "open" : ""}`}
        role="dialog"
        aria-label="SM NextGen assistant"
        aria-hidden={!open}
      >
        <div
          className="flex items-center gap-2.5 px-4 py-3.5 border-b"
          style={{ borderColor: "var(--dv)" }}
        >
          <img
            src="/images/logo.png"
            alt=""
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex-1">
            <b className="block text-[14.5px]" style={{ color: "var(--text)" }}>
              SM NextGen Assistant
            </b>
            <small className="text-xs" style={{ color: "var(--muted)" }}>
              Answers from our website
            </small>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close assistant"
            className="w-8 h-8 rounded-full border flex items-center justify-center bg-transparent cursor-pointer"
            style={{ borderColor: "var(--dv)", color: "var(--text)" }}
          >
            <SmnIcon name="x" className="w-4 h-4 stroke-current fill-none" />
          </button>
        </div>

        <div
          ref={logRef}
          className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-2.5"
          role="log"
          aria-live="polite"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className="max-w-[88%] px-3.5 py-2.5 rounded-[18px] text-[13.5px] leading-relaxed"
              style={{
                alignSelf: m.sender === "u" ? "flex-end" : "flex-start",
                background: m.sender === "u" ? "var(--btn)" : "var(--chip)",
                color: m.sender === "u" ? "var(--onteal)" : "var(--text)",
                borderBottomRightRadius: m.sender === "u" ? 6 : 18,
                borderBottomLeftRadius: m.sender === "b" ? 6 : 18,
              }}
            >
              <p>{m.text}</p>
              {m.links?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {m.links.map(([label, href]) =>
                    href.startsWith("http") ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-full text-xs font-medium border"
                        style={{
                          background: "var(--pop)",
                          borderColor: "var(--dv)",
                          color: "var(--tt)",
                        }}
                      >
                        {label}
                      </a>
                    ) : (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => {
                          if (window.innerWidth < 700) setOpen(false);
                        }}
                        className="px-3 py-1 rounded-full text-xs font-medium border"
                        style={{
                          background: "var(--pop)",
                          borderColor: "var(--dv)",
                          color: "var(--tt)",
                        }}
                      >
                        {label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div
              className="px-4 py-3 rounded-[18px] text-xs"
              style={{ alignSelf: "flex-start", background: "var(--chip)", color: "var(--tt)" }}
            >
              Typing…
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="flex flex-wrap gap-1.5 px-3.5 pb-2.5 max-h-24 overflow-y-auto">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              className="px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer"
              style={{
                borderColor: "var(--dv)",
                background: "var(--pop)",
                color: "var(--text)",
              }}
            >
              {q}
            </button>
          ))}
        </div>

        <form
          className="flex gap-2 px-3.5 py-2.5 border-t"
          style={{ borderColor: "var(--dv)" }}
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Ask a question"
            placeholder="Ask about our services…"
            maxLength={200}
            className="smn-input flex-1 min-w-0 !rounded-full !py-2.5 !px-4 text-sm"
          />
          <button type="submit" className="smn-btn smn-b1 !py-2.5 !px-5 text-sm">
            Send
          </button>
        </form>
        <p className="text-[11px] text-center px-3.5 pb-3" style={{ color: "var(--muted)" }}>
          Automated answers based on this website. For detailed advice, talk to our team.
        </p>
      </section>
    </>
  );
}
