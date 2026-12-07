"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SmnIcon } from "./smn/SmnIcons";
import { CAPABILITY_PILLARS } from "../lib/smnData";

export default function Header() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [capOpen, setCapOpen] = useState(false);
  const [capHush, setCapHush] = useState(false);
  const navRef = useRef(null);
  const toggleBtnRef = useRef(null);

  // Sync theme state on mount
  useEffect(() => {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ||
      document.documentElement.classList.contains("dark");
    setIsDark(cur);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setCapOpen(false);
  }, [pathname]);

  // Escape and outside click handlers
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCapOpen(false);
      }
    };
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMobileOpen(false);
        setCapOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1080) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const applyTheme = (nextDark) => {
    const mode = nextDark ? "dark" : "light";
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
    if (nextDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("smn-theme", mode);
      localStorage.setItem("theme", mode);
    } catch {}
    setIsDark(nextDark);
  };

  const handleToggleTheme = () => {
    const nextDark = !isDark;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const btn = toggleBtnRef.current;

    if (document.startViewTransition && !reduced && btn) {
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const rad = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      const vt = document.startViewTransition(() => applyTheme(nextDark));
      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${rad}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 750,
              easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
    } else {
      document.documentElement.classList.add("theming");
      applyTheme(nextDark);
      setTimeout(() => document.documentElement.classList.remove("theming"), 550);
    }
  };

  const isCapActive =
    pathname?.startsWith("/capabilities") ||
    pathname?.startsWith("/services") ||
    pathname?.startsWith("/industries") ||
    pathname?.startsWith("/tools");

  const isHowActive =
    pathname?.startsWith("/how-we-grow") || pathname?.startsWith("/how-we-work");

  const isWorkActive =
    pathname?.startsWith("/our-work") || pathname?.startsWith("/case-studies");

  const isCompanyActive =
    pathname?.startsWith("/company") ||
    pathname?.startsWith("/about") ||
    pathname?.startsWith("/insights") ||
    pathname?.startsWith("/blogs");

  return (
    <nav ref={navRef} className="smn-nav" aria-label="Main navigation">
      <div className="smn-bar smn-glass">
        {/* Brand Logo -> Homepage */}
        <Link href="/" className="smn-brand" aria-label="SM NextGen home">
          <img src="/images/logo.png" alt="SM NextGen" width={42} height={42} />
          <span className="smn-brand-text">
            SM NextGen
            <small>Business Growth Partner</small>
          </span>
        </Link>

        {/* 5 Clean Primary Navigation Options matching HTML reference */}
        <div className="smn-links">
          {/* 1. Capabilities Mega Dropdown */}
          <div
            className={`smn-dd ${capOpen ? "open" : ""} ${capHush ? "hush" : ""}`}
            onMouseLeave={() => {
              setCapOpen(false);
              setCapHush(false);
            }}
          >
            <button
              type="button"
              className="smn-ddb"
              aria-expanded={capOpen}
              aria-haspopup="true"
              aria-current={isCapActive ? "page" : undefined}
              onClick={() => {
                setCapHush(false);
                setCapOpen((o) => !o);
              }}
            >
              <span>Capabilities</span>
              <svg className="smn-car" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div className="smn-mega">
              {CAPABILITY_PILLARS.map((pillar) => (
                <Link
                  key={pillar.slug}
                  href={`/capabilities/${pillar.slug}`}
                  className="smn-mi"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  <span className="smn-ic">
                    <SmnIcon name={pillar.iconKey} />
                  </span>
                  <b>{pillar.title}</b>
                  <small>{pillar.menuSummary}</small>
                </Link>
              ))}
              <div className="smn-mx">
                <Link
                  href="/capabilities"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  All Capabilities →
                </Link>
                <Link
                  href="/industries"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  Industry Blueprints
                </Link>
                <Link
                  href="/our-work"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  Case Studies
                </Link>
                <Link
                  href="/tools"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  Growth Tools
                </Link>
                <Link
                  href="/insights"
                  onClick={() => {
                    setCapOpen(false);
                    setCapHush(true);
                  }}
                >
                  Insights
                </Link>
              </div>
            </div>
          </div>

          {/* 2. How We Grow */}
          <Link
            href="/how-we-grow"
            aria-current={isHowActive ? "page" : undefined}
          >
            How We Grow
          </Link>

          {/* 3. Growth OS Product */}
          <Link
            href="/growth-os"
            className="smn-g"
            aria-current={pathname?.startsWith("/growth-os") ? "page" : undefined}
          >
            Growth OS <i className="smn-v">v1.0</i>
          </Link>

          {/* 4. About */}
          <Link
            href="/company/about"
            aria-current={isCompanyActive ? "page" : undefined}
          >
            About
          </Link>

          {/* 5. Contact */}
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </div>

        {/* Right Controls: Theme Toggle, CTA Pill & Hamburger */}
        <div className="smn-rt">
          <button
            ref={toggleBtnRef}
            className="smn-tg"
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
              </svg>
            )}
          </button>

          <Link href="/contact" className="smn-btn smn-b1 smn-mini">
            Start a Conversation
          </Link>

          <button
            className="smn-mb"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="smn-mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <div
        id="smn-mobile-menu"
        className={`smn-menu smn-glass ${mobileOpen ? "open" : ""}`}
      >
        <details className="smn-md">
          <summary>Capabilities</summary>
          <div className="smn-sub">
            {CAPABILITY_PILLARS.map((p) => (
              <Link key={p.slug} href={`/capabilities/${p.slug}`}>
                {p.title}
              </Link>
            ))}
            <Link href="/capabilities">All Capabilities</Link>
            <Link href="/industries">Industry Blueprints</Link>
            <Link href="/our-work">Case Studies</Link>
            <Link href="/tools">Growth Tools</Link>
          </div>
        </details>

        <Link href="/how-we-grow">How We Grow</Link>
        <Link href="/growth-os" style={{ color: "var(--tt)" }}>
          Growth OS
        </Link>
        <Link href="/company/about">About</Link>
        <Link href="/contact">Contact</Link>

        <Link href="/contact" className="smn-btn smn-b1 smn-mcta">
          Start a Conversation
        </Link>
      </div>
    </nav>
  );
}
