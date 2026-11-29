import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

async function getOwnerClient(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const ownerEmail = (
    process.env.APC_OWNER_EMAIL || process.env.NEXT_PUBLIC_OWNER_EMAIL || ""
  ).trim().toLowerCase();
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7).trim() : "";

  if (!url || !key || !ownerEmail || !token) return null;

  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user?.email || data.user.email.toLowerCase() !== ownerEmail) {
    return null;
  }
  return client;
}

function rank(rows: Record<string, unknown>[], key: string, limit = 8) {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const value = typeof row[key] === "string" ? String(row[key]).trim() : "";
    if (!value) continue;
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function GET(request: Request) {
  const client = await getOwnerClient(request);
  if (!client) return Response.json({ error: "Owner access required." }, { status: 401 });

  try {
    const [eventsResult, locatedCountResult] = await Promise.all([
      client
        .from("visitor_geo_events")
        .select("country,country_code,region,city,timezone,device_type,browser,event_type,item_name,page_path,created_at,location_source")
        .order("created_at", { ascending: false })
        .limit(1000),
      client
        .from("visitor_geo_events")
        .select("id", { count: "exact", head: true })
        .eq("event_type", "page_view")
        .not("country", "is", null),
    ]);

    if (eventsResult.error) throw eventsResult.error;
    if (locatedCountResult.error) throw locatedCountResult.error;

    const rows = eventsResult.data || [];
    const pageViews = rows.filter((row) => row.event_type === "page_view");
    const regionRows = pageViews.map((row) => ({
      region: [row.region, row.country].filter(Boolean).join(", "),
    }));

    const recentVisits = pageViews.slice(0, 20).map((row) => ({
      country: row.country,
      country_code: row.country_code,
      region: row.region,
      city: row.city,
      timezone: row.timezone,
      device_type: row.device_type,
      browser: row.browser,
      page_path: row.page_path,
      created_at: row.created_at,
      location_source: row.location_source,
    }));

    return Response.json(
      {
        totalLocatedVisits: locatedCountResult.count || 0,
        topCountries: rank(pageViews, "country"),
        topRegions: rank(regionRows, "region"),
        topDevices: rank(pageViews, "device_type"),
        recentVisits,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return Response.json({ error: "Unable to load private visitor analytics." }, { status: 500 });
  }
}
