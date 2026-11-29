import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

type CampaignPayload = {
  name: string;
  placement: "assistant_featured";
  status: "active" | "paused";
  headline: string;
  label: string;
  description: string;
  cta_label: string;
  href: string;
  disclosure: string;
  starts_at: string | null;
  ends_at: string | null;
};

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function verifyOwner(request: Request) {
  const authorization = request.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : "";
  const ownerEmail = (
    process.env.APC_OWNER_EMAIL || process.env.NEXT_PUBLIC_OWNER_EMAIL || ""
  ).trim().toLowerCase();
  const client = adminClient();

  if (!client || !token || !ownerEmail) return null;

  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user?.email) return null;
  if (data.user.email.toLowerCase() !== ownerEmail) return null;

  return { client, user: data.user };
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function parseDate(value: unknown) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string") return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

function normalizePayload(body: Record<string, unknown>): CampaignPayload | null {
  const name = cleanText(body.name, 100);
  const headline = cleanText(body.headline, 120);
  const label = cleanText(body.label, 40);
  const description = cleanText(body.description, 600);
  const cta_label = cleanText(body.cta_label, 40);
  const href = cleanText(body.href, 500);
  const disclosure = cleanText(body.disclosure, 400);
  const status = body.status === "active" ? "active" : body.status === "paused" ? "paused" : null;
  const starts_at = parseDate(body.starts_at);
  const ends_at = parseDate(body.ends_at);
  const safeHref = href.startsWith("/") && !href.startsWith("//")
    ? true
    : /^https:\/\/[^\s]+$/i.test(href);

  if (
    !name || !headline || !label || !description || !cta_label ||
    !href || !safeHref || !status || starts_at === undefined || ends_at === undefined
  ) return null;

  if (starts_at && ends_at && new Date(ends_at) <= new Date(starts_at)) return null;

  return {
    name,
    placement: "assistant_featured",
    status,
    headline,
    label,
    description,
    cta_label,
    href,
    disclosure,
    starts_at,
    ends_at,
  };
}

function campaignIsInWindow(campaign: Record<string, unknown>, now: number) {
  const start = campaign.starts_at ? new Date(String(campaign.starts_at)).getTime() : null;
  const end = campaign.ends_at ? new Date(String(campaign.ends_at)).getTime() : null;
  return (!start || start <= now) && (!end || end > now);
}

export async function GET(request: Request) {
  const client = adminClient();
  if (!client) {
    return Response.json(
      { error: "Campaign storage is not configured. Add the Supabase service-role key and run the APC campaign migration." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const owner = await verifyOwner(request);
    const { data, error } = await client
      .from("apc_ad_campaigns")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const rows = data || [];
    const campaigns = owner
      ? rows
      : rows
          .filter((row) => row.status === "active" && campaignIsInWindow(row, Date.now()))
          .map((row) => ({
            id: row.id,
            name: row.name,
            placement: row.placement,
            status: row.status,
            headline: row.headline,
            label: row.label,
            description: row.description,
            ctaLabel: row.cta_label,
            href: row.href,
            disclosure: row.disclosure,
            startsAt: row.starts_at,
            endsAt: row.ends_at,
          }));

    return Response.json(
      { campaigns },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return Response.json({ error: "Unable to load APC campaigns." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const owner = await verifyOwner(request);
  if (!owner) return Response.json({ error: "Owner access required." }, { status: 401 });

  try {
    const body = await request.json();
    const payload = normalizePayload(body || {});
    if (!payload) return Response.json({ error: "Check the campaign fields, destination link, and schedule." }, { status: 400 });

    if (payload.status === "active") {
      await owner.client
        .from("apc_ad_campaigns")
        .update({ status: "paused" })
        .eq("placement", "assistant_featured")
        .eq("status", "active");
    }

    const { data, error } = await owner.client
      .from("apc_ad_campaigns")
      .insert(payload)
      .select("*")
      .single();

    if (error) throw error;
    return Response.json({ campaign: data }, { status: 201 });
  } catch {
    return Response.json({ error: "Unable to save this campaign. Confirm the APC campaign database migration has been run." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const owner = await verifyOwner(request);
  if (!owner) return Response.json({ error: "Owner access required." }, { status: 401 });

  try {
    const body = await request.json();
    const id = cleanText(body?.id, 80);
    const payload = normalizePayload(body || {});
    if (!id || !payload) return Response.json({ error: "Campaign ID or campaign fields are invalid." }, { status: 400 });

    if (payload.status === "active") {
      await owner.client
        .from("apc_ad_campaigns")
        .update({ status: "paused" })
        .eq("placement", "assistant_featured")
        .eq("status", "active")
        .neq("id", id);
    }

    const { data, error } = await owner.client
      .from("apc_ad_campaigns")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;
    return Response.json({ campaign: data });
  } catch {
    return Response.json({ error: "Unable to update this campaign." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const owner = await verifyOwner(request);
  if (!owner) return Response.json({ error: "Owner access required." }, { status: 401 });

  try {
    const body = await request.json();
    const id = cleanText(body?.id, 80);
    if (!id) return Response.json({ error: "Campaign ID is required." }, { status: 400 });

    const { error } = await owner.client
      .from("apc_ad_campaigns")
      .delete()
      .eq("id", id);

    if (error) throw error;
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Unable to delete this campaign." }, { status: 500 });
  }
}
