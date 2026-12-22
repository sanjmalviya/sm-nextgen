import crypto from "crypto";
import { NextResponse } from "next/server";

const sha256 = (value) =>
  crypto.createHash("sha256").update(String(value).trim().toLowerCase()).digest("hex");

export async function POST(req) {
  try {
    const pixelId = process.env.META_PIXEL_ID;
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

    if (!pixelId || !accessToken) {
      return NextResponse.json(
        { error: "Meta Conversions API is not configured on the server." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const {
      eventName = "Lead",
      eventId,
      eventSourceUrl,
      email,
      phone,
      fbp,
      fbc,
      customData,
      testEventCode,
    } = body || {};

    if (!eventName || !eventId) {
      return NextResponse.json(
        { error: "eventName and eventId are required." },
        { status: 400 }
      );
    }

    const clientIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      undefined;

    const cleanPhone = phone ? String(phone).replace(/\D/g, "") : "";
    const userData = {
      ...(clientIp ? { client_ip_address: clientIp } : {}),
      ...(req.headers.get("user-agent")
        ? { client_user_agent: req.headers.get("user-agent") }
        : {}),
      ...(fbp ? { fbp } : {}),
      ...(fbc ? { fbc } : {}),
      ...(email ? { em: [sha256(email)] } : {}),
      ...(cleanPhone ? { ph: [sha256(cleanPhone)] } : {}),
    };

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: "website",
          ...(eventSourceUrl ? { event_source_url: eventSourceUrl } : {}),
          user_data: userData,
          ...(customData && typeof customData === "object" ? { custom_data: customData } : {}),
        },
      ],
      ...(testEventCode ? { test_event_code: testEventCode } : {}),
      access_token: accessToken,
    };

    const res = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send Meta CAPI event" },
      { status: 500 }
    );
  }
}
