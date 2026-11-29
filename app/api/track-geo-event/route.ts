import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const requestBuckets = new Map<string, { count: number; resetAt: number }>();

function limited(key: string) {
  const now = Date.now();
  const current = requestBuckets.get(key);
  if (!current || current.resetAt <= now) {
    requestBuckets.set(key, { count: 1, resetAt: now + 60_000 });
    if (requestBuckets.size > 1000) {
      for (const [bucketKey, bucket] of requestBuckets) {
        if (bucket.resetAt <= now) requestBuckets.delete(bucketKey);
      }
    }
    return false;
  }
  if (current.count >= 45) return true;
  current.count += 1;
  if (requestBuckets.size > 1000) {
    for (const [key, bucket] of requestBuckets) {
      if (bucket.resetAt <= now) requestBuckets.delete(key);
    }
  }
  return false;
}

function safeText(value: unknown, max = 250) {
  return typeof value === "string" ? value.trim().slice(0, max) : null;
}

function headerText(request: Request, name: string, max = 120) {
  const value = request.headers.get(name);
  if (!value) return null;
  try {
    return decodeURIComponent(value).trim().slice(0, max) || null;
  } catch {
    return value.trim().slice(0, max) || null;
  }
}

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return Response.json({ error: "Private location analytics are not configured." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const sessionId = safeText(body?.session_id, 80);
    const eventType = safeText(body?.event_type, 60);

    if (!sessionId || !eventType || !/^[a-z0-9_]+$/i.test(eventType)) {
      return Response.json({ error: "Invalid visitor event." }, { status: 400 });
    }

    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const rateKey = forwarded || sessionId;
    if (limited(rateKey)) {
      return Response.json({ error: "Please slow down and try again shortly." }, { status: 429 });
    }

    const rawMetadata =
      body?.metadata && typeof body.metadata === "object" && !Array.isArray(body.metadata)
        ? body.metadata
        : {};
    const metadata = Object.fromEntries(
      Object.entries(rawMetadata)
        .slice(0, 12)
        .filter(([, value]) =>
          value === null ||
          typeof value === "string" ||
          typeof value === "number" ||
          typeof value === "boolean"
        )
        .map(([name, value]) => [String(name).slice(0, 40), typeof value === "string" ? value.slice(0, 250) : value])
    );

    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const countryCode = headerText(request, "x-vercel-ip-country", 3);
    const countryName = countryCode
      ? new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode) || countryCode
      : null;
    const row = {
      session_id: sessionId,
      event_type: eventType,
      page_path: safeText(body?.page_path, 300),
      item_name: safeText(body?.item_name, 150),
      url: safeText(body?.url, 500),
      country: countryName,
      country_code: countryCode,
      region: headerText(request, "x-vercel-ip-country-region", 80),
      city: headerText(request, "x-vercel-ip-city", 100),
      timezone: headerText(request, "x-vercel-ip-timezone", 80),
      device_type: safeText(body?.device_type, 30),
      browser: safeText(body?.browser, 40),
      referrer: safeText(body?.referrer, 500),
      metadata,
      location_source: countryCode ? "vercel_ip_estimate" : "unavailable",
    };

    const { error } = await client.from("visitor_geo_events").insert(row);
    if (error) {
      return Response.json({ error: "Location analytics storage is not ready." }, { status: 503 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Unable to record visitor analytics." }, { status: 500 });
  }
}
