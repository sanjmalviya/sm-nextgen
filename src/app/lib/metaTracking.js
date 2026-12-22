"use client";

function getCookie(name) {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : undefined;
}

function generateEventId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Send deduplicated conversion event to both:
 * 1. Meta Pixel (browser, loaded via GTM)
 * 2. Meta Conversions API (/api/meta-capi, server-side)
 * Both share the exact same eventId for Events Manager deduplication.
 */
export async function trackMetaConversion({
  eventName = "Lead",
  email,
  phone,
  customData,
  testEventCode,
} = {}) {
  if (typeof window === "undefined") return;
  const eventId = generateEventId();

  try {
    if (typeof window.fbq === "function") {
      window.fbq("track", eventName, customData || {}, { eventID: eventId });
    }
  } catch {
    // Non-blocking: never prevent form submission
  }

  try {
    await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        eventName,
        eventId,
        eventSourceUrl: window.location.href,
        ...(email ? { email } : {}),
        ...(phone ? { phone } : {}),
        fbp: getCookie("_fbp"),
        fbc: getCookie("_fbc"),
        ...(customData ? { customData } : {}),
        ...(testEventCode ? { testEventCode } : {}),
      }),
    });
  } catch {
    // Non-blocking: never prevent form submission
  }
}
