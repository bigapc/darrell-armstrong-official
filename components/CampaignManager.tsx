"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Campaign = {
  id: string;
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
  created_at: string;
};

type Draft = Omit<Campaign, "id" | "created_at">;

type CampaignMetrics = {
  impressions: number;
  clicks: number;
};

const emptyDraft: Draft = {
  name: "",
  placement: "assistant_featured",
  status: "paused",
  headline: "",
  label: "Coming Soon",
  description: "",
  cta_label: "Learn more",
  href: "/coming-soon",
  disclosure: "",
  starts_at: null,
  ends_at: null,
};

function toLocalDate(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function toIso(value: string) {
  return value ? new Date(value).toISOString() : null;
}

export default function CampaignManager() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [metrics, setMetrics] = useState<Record<string, CampaignMetrics>>({});
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function accessToken() {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || "";
  }

  async function loadCampaigns() {
    setLoading(true);
    setError("");
    try {
      const token = await accessToken();
      const response = await fetch("/api/apc-campaigns", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Campaigns could not be loaded.");
      const loadedCampaigns: Campaign[] = Array.isArray(data.campaigns) ? data.campaigns : [];
      setCampaigns(loadedCampaigns);

      const metricEntries = await Promise.all(
        loadedCampaigns.map(async (campaign) => {
          const [impressions, clicks] = await Promise.all([
            supabase
              .from("visitor_events")
              .select("id", { count: "exact", head: true })
              .eq("event_type", "apc_ad_impression")
              .eq("metadata->>campaign_id", campaign.id),
            supabase
              .from("visitor_events")
              .select("id", { count: "exact", head: true })
              .eq("event_type", "apc_ad_click")
              .eq("metadata->>campaign_id", campaign.id),
          ]);
          return [
            campaign.id,
            {
              impressions: impressions.count || 0,
              clicks: clicks.count || 0,
            },
          ] as const;
        })
      );
      setMetrics(Object.fromEntries(metricEntries));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Campaigns could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadCampaigns();
  }, []);

  function startNew() {
    setEditingId(null);
    setDraft(emptyDraft);
    setMessage("");
    setError("");
  }

  function startEdit(campaign: Campaign) {
    setEditingId(campaign.id);
    setDraft({
      name: campaign.name,
      placement: campaign.placement,
      status: campaign.status,
      headline: campaign.headline,
      label: campaign.label,
      description: campaign.description,
      cta_label: campaign.cta_label,
      href: campaign.href,
      disclosure: campaign.disclosure || "",
      starts_at: toLocalDate(campaign.starts_at),
      ends_at: toLocalDate(campaign.ends_at),
    });
    setMessage("");
    setError("");
  }

  async function saveCampaign(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = await accessToken();
      if (!token) throw new Error("Please sign in again to manage campaigns.");

      const payload = {
        ...draft,
        starts_at: toIso(draft.starts_at || ""),
        ends_at: toIso(draft.ends_at || ""),
      };
      const response = await fetch("/api/apc-campaigns", {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingId ? { ...payload, id: editingId } : payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Campaign could not be saved.");

      setMessage(editingId ? "Campaign updated." : "Campaign created.");
      setEditingId(null);
      setDraft(emptyDraft);
      await loadCampaigns();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Campaign could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(campaign: Campaign) {
    setError("");
    setMessage("");
    try {
      const token = await accessToken();
      if (!token) throw new Error("Please sign in again to manage campaigns.");
      const response = await fetch("/api/apc-campaigns", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...campaign,
          id: campaign.id,
          status: campaign.status === "active" ? "paused" : "active",
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Campaign status could not be changed.");
      setMessage(campaign.status === "active" ? "Campaign paused." : "Campaign activated. Other featured campaigns were paused.");
      await loadCampaigns();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Campaign status could not be changed.");
    }
  }

  async function deleteCampaign(campaign: Campaign) {
    if (!window.confirm(`Delete the campaign "${campaign.name}"? This cannot be undone.`)) return;
    setError("");
    setMessage("");
    try {
      const token = await accessToken();
      if (!token) throw new Error("Please sign in again to manage campaigns.");
      const response = await fetch("/api/apc-campaigns", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: campaign.id }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Campaign could not be deleted.");
      if (editingId === campaign.id) startNew();
      setMessage("Campaign deleted.");
      await loadCampaigns();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Campaign could not be deleted.");
    }
  }

  return (
    <section id="apc-advertising-manager" className="mt-10 rounded-3xl border border-[#B82032]/50 bg-[#10131d] p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#e65b6a]">
            Private marketing tools
          </p>
          <h2 className="mt-2 text-3xl font-black text-white">APC Advertising Manager</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
            Create and manage the promotion featured inside APC-AI. Only one featured campaign can be active at a time.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="rounded-full bg-[#B82032] px-5 py-3 text-sm font-black text-white hover:bg-[#991b2b]"
        >
          + New campaign
        </button>
      </div>

      {(message || error) && (
        <p className={`mt-5 rounded-xl border p-3 text-sm font-semibold ${error ? "border-red-500/40 bg-red-950/40 text-red-200" : "border-emerald-500/30 bg-emerald-950/30 text-emerald-200"}`} role="status">
          {error || message}
        </p>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <div>
          <h3 className="text-lg font-black text-white">Your campaigns</h3>
          {loading ? (
            <p className="mt-4 text-sm text-zinc-400">Loading campaigns…</p>
          ) : campaigns.length === 0 ? (
            <p className="mt-4 rounded-2xl bg-black/40 p-5 text-sm text-zinc-400">
              No campaigns yet. Create your first APC promotion.
            </p>
          ) : (
            <div className="mt-4 grid gap-3">
              {campaigns.map((campaign) => (
                <article key={campaign.id} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-black text-white">{campaign.name}</p>
                      <p className="mt-1 text-xs text-zinc-400">{campaign.headline}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider ${campaign.status === "active" ? "bg-emerald-950 text-emerald-300" : "bg-zinc-800 text-zinc-300"}`}>
                      {campaign.status}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-5 text-zinc-400">{campaign.description}</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-[#11141e] p-2">
                      <p className="text-[9px] uppercase tracking-wide text-zinc-500">Impressions</p>
                      <p className="mt-1 text-lg font-black text-white">{metrics[campaign.id]?.impressions ?? "—"}</p>
                    </div>
                    <div className="rounded-xl bg-[#11141e] p-2">
                      <p className="text-[9px] uppercase tracking-wide text-zinc-500">Clicks</p>
                      <p className="mt-1 text-lg font-black text-white">{metrics[campaign.id]?.clicks ?? "—"}</p>
                    </div>
                    <div className="rounded-xl bg-[#11141e] p-2">
                      <p className="text-[9px] uppercase tracking-wide text-zinc-500">Click rate</p>
                      <p className="mt-1 text-lg font-black text-white">
                        {metrics[campaign.id]?.impressions
                          ? `${(((metrics[campaign.id]?.clicks || 0) / (metrics[campaign.id]?.impressions || 1)) * 100).toFixed(1)}%`
                          : "—"}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 break-all text-[11px] text-zinc-500">{campaign.href}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={() => startEdit(campaign)} className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white hover:border-[#B82032]">
                      Edit
                    </button>
                    <button type="button" onClick={() => void toggleStatus(campaign)} className="rounded-full border border-[#B82032]/60 px-4 py-2 text-xs font-bold text-white hover:bg-[#B82032]/20">
                      {campaign.status === "active" ? "Pause" : "Activate"}
                    </button>
                    <button type="button" onClick={() => void deleteCampaign(campaign)} className="rounded-full border border-red-900/70 px-4 py-2 text-xs font-bold text-red-200 hover:bg-red-950/60">
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={saveCampaign} className="rounded-2xl border border-white/10 bg-black/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-black text-white">{editingId ? "Edit campaign" : "Create campaign"}</h3>
            {editingId && <button type="button" onClick={startNew} className="text-xs font-bold text-zinc-400 hover:text-white">Cancel edit</button>}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Campaign name
              <input required maxLength={100} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="APCDaily Pay Card" className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Headline
              <input required maxLength={120} value={draft.headline} onChange={(e) => setDraft({ ...draft, headline: e.target.value })} placeholder="Meet the APCDaily Pay Card" className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300">
              Campaign label
              <input required maxLength={40} value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} placeholder="Coming Soon" className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300">
              Button text
              <input required maxLength={40} value={draft.cta_label} onChange={(e) => setDraft({ ...draft, cta_label: e.target.value })} placeholder="Explore the concept" className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Promotion description
              <textarea required maxLength={600} rows={3} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Tell visitors what this promotion is about." className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Destination link
              <input required maxLength={500} value={draft.href} onChange={(e) => setDraft({ ...draft, href: e.target.value })} placeholder="/apcdaily-pay-card or https://example.com" className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
              <span className="font-normal text-zinc-500">Use a website path or a secure https:// link.</span>
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Disclosure / fine print
              <textarea maxLength={400} rows={2} value={draft.disclosure} onChange={(e) => setDraft({ ...draft, disclosure: e.target.value })} placeholder="Required product or offer clarification." className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300">
              Start date and time
              <input type="datetime-local" value={draft.starts_at || ""} onChange={(e) => setDraft({ ...draft, starts_at: e.target.value || null })} className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300">
              End date and time
              <input type="datetime-local" value={draft.ends_at || ""} onChange={(e) => setDraft({ ...draft, ends_at: e.target.value || null })} className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]" />
            </label>
            <label className="grid gap-1 text-xs font-bold text-zinc-300 sm:col-span-2">
              Status
              <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Draft["status"] })} className="rounded-xl border border-white/10 bg-[#11141e] px-3 py-3 text-sm text-white outline-none focus:border-[#B82032]">
                <option value="paused">Paused / draft</option>
                <option value="active">Active featured campaign</option>
              </select>
            </label>
          </div>

          <button type="submit" disabled={saving} className="mt-5 w-full rounded-full bg-[#B82032] px-5 py-3 text-sm font-black text-white hover:bg-[#991b2b] disabled:opacity-60">
            {saving ? "Saving…" : editingId ? "Save campaign changes" : "Create campaign"}
          </button>
          <p className="mt-3 text-[11px] leading-5 text-zinc-500">
            Activating a campaign automatically pauses any other featured campaign. Schedule times use your browser's local time.
          </p>
        </form>
      </div>
    </section>
  );
}
