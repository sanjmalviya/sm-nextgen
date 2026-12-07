import React from "react";

// Exact crisp stroke SVG geometry matching the SM NextGen design reference
const ICON_PATHS = {
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v3M21 12h-3" />
    </>
  ),
  mega: (
    <>
      <path d="M3 11l14-6v14L3 13zM7 14l2 6h3l-1-5" />
    </>
  ),
  browser: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="3" />
      <path d="M3 9h18M8 21h8" />
    </>
  ),
  funnel: (
    <>
      <path d="M3 5h18l-7 8v6l-4-2v-4z" />
    </>
  ),
  cog: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  chart: (
    <>
      <path d="M3 20V9M9 20V4M15 20v-8M21 20V8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  pulse: (
    <>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </>
  ),
  trend: (
    <>
      <path d="M4 19l5-6 4 3 7-10" />
      <circle cx="20" cy="6" r="1.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 19c0-4 2-6 4-8 2-2 4-6 10-7 0 6-2 9-4 11-2 2-4 4-8 4z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
      <path d="M5 19l-2 2" />
    </>
  ),
  bolt: (
    <>
      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3.5 3.5 0 010 7M18 14c2.5.6 3.5 2.5 3.5 6" />
    </>
  ),
  building: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
  brief: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3.6 20.4l1.2-4.3A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.1-1.1l-4.3 1z" />
      <path d="M9.3 8.8c.2-.4.4-.4.7-.4h.6c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5-.1.7l-.4.5c-.2.2-.2.4 0 .7.4.7 1.1 1.4 1.9 1.8.3.1.5.1.7-.1l.6-.6c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.6 0 .7-.5 1.5-1.4 1.7-.7.2-2.2-.1-3.9-1.1-1.7-1-3-2.6-3.4-3.7-.3-.9 0-2 .5-2.6z" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.5 12h11L21 7H6" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z" />
    </>
  ),
  home: (
    <>
      <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />
    </>
  ),
  cap: (
    <>
      <path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
    </>
  ),
  check: (
    <>
      <path d="M5 12l5 5 9-10" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  phone: (
    <>
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 005.6 0l3-3a4 4 0 00-5.6-5.6l-1 1M14 10a4 4 0 00-5.6 0l-3 3a4 4 0 005.6 5.6l1-1" />
    </>
  ),
  prev: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  bot: (
    <>
      <rect x="4" y="7" width="16" height="12" rx="4" />
      <path d="M12 7V4M9 13h.01M15 13h.01M9.5 16.5c1.5 1 3.5 1 5 0" />
    </>
  ),
};

export function SmnIcon({ name, className = "" }) {
  const path = ICON_PATHS[name] || ICON_PATHS.target;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {path}
    </svg>
  );
}
