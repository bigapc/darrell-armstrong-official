"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import LeadManager from "@/components/LeadManager";
import CampaignManager from "@/components/CampaignManager";

type StatCard = {
  label: string;
  value: string | number;
  note: string;
};

type ClickedItem = {
  item_name: string;
  count: number;
  event_type: string;
};

type SchoolRequestLead = {
  name: string | null;
  organization: string | null;
  email: string | null;
  book_title: string | null;
  quantity: string | null;
  status: string | null;
  created_at: string | null;
};

type SpeakingRequestLead = {
  name: string | null;
  organization: string | null;
  email: string | null;
  event_type: string | null;
  event_date: string | null;
  status: string | null;
  created_at: string | null;
};

type RankedLocation = {
  label: string;
  count: number;
};

type GeoVisit = {
  country: string | null;
  country_code: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  device_type: string | null;
  browser: string | null;
  page_path: string | null;
  created_at: string | null;
  location_source: string | null;
};

type GeoSummary = {
  totalLocatedVisits: number;
  topCountries: RankedLocation[];
  topRegions: RankedLocation[];
  topDevices: RankedLocation[];
  recentVisits: GeoVisit[];
};

const emptyGeoSummary: GeoSummary = {
  totalLocatedVisits: 0,
  topCountries: [],
  topRegions: [],
  topDevices: [],
  recentVisits: [],
};

function formatVisitorTime(value: string | null, timezone: string | null) {
  if (!value) return "Time unavailable";
  try {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: timezone || "UTC",
    }).format(new Date(value));
  } catch {
    return new Date(value).toLocaleString();
  }
}

export default function OwnerDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [notice, setNotice] = useState("");
  const [visitorCount, setVisitorCount] = useState(0);
  const [newsletterCount, setNewsletterCount] = useState(0);
  const [contactCount, setContactCount] = useState(0);
  const [speakingCount, setSpeakingCount] = useState(0);
  const [schoolCount, setSchoolCount] = useState(0);
  const [amazonClicks, setAmazonClicks] = useState(0);
  const [barnesClicks, setBarnesClicks] = useState(0);
  const [trailerClicks, setTrailerClicks] = useState(0);
  const [productClicks, setProductClicks] = useState(0);
  const [comingSoonClicks, setComingSoonClicks] = useState(0);
  const [apcAiOpens, setApcAiOpens] = useState(0);
  const [apcAdImpressions, setApcAdImpressions] = useState(0);
  const [apcAdClicks, setApcAdClicks] = useState(0);
  const [apcAdLeads, setApcAdLeads] = useState(0);
  const [schoolConversions, setSchoolConversions] = useState(0);
  const [speakingConversions, setSpeakingConversions] = useState(0);
  const [topPages, setTopPages] = useState<{ page_path: string; count: number }[]>([]);
  const [topClickedItems, setTopClickedItems] = useState<ClickedItem[]>([]);
  const [latestSchoolRequests, setLatestSchoolRequests] = useState<SchoolRequestLead[]>([]);
  const [latestSpeakingRequests, setLatestSpeakingRequests] = useState<SpeakingRequestLead[]>([]);
  const [geoSummary, setGeoSummary] = useState<GeoSummary>(emptyGeoSummary);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);

      if (!isSupabaseConfigured) {
        setNotice("Supabase is not configured yet. Add real keys in .env.local.");
        setAuthorized(false);
        setLoading(false);
        return;
      }

      const ownerEmail = process.env.NEXT_PUBLIC_OWNER_EMAIL;
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user || user.email?.toLowerCase() !== ownerEmail?.toLowerCase()) {
        setAuthorized(false);
        setLoading(false);
        router.push("/owner-login");
        return;
      }

      setAuthorized(true);

      const [
        visitorResult,
        newsletterResult,
        contactResult,
        speakingResult,
        schoolResult,
        pageResult,
        amazonResult,
        barnesResult,
        trailerResult,
        productResult,
        comingSoonResult,
        apcAiOpenResult,
        apcAdImpressionResult,
        apcAdClickResult,
        apcAdLeadResult,
        clickItemsResult,
        schoolConversionResult,
        speakingConversionResult,
        latestSchoolResult,
        latestSpeakingResult,
      ] = await Promise.all([
        supabase.from("visitor_events").select("*", { count: "exact", head: true }),
        supabase.from("newsletter_signups").select("*", { count: "exact", head: true }),
        supabase.from("contact_requests").select("*", { count: "exact", head: true }),
        supabase.from("speaking_requests").select("*", { count: "exact", head: true }),
        supabase.from("school_requests").select("*", { count: "exact", head: true }),
        supabase
          .from("visitor_events")
          .select("page_path")
          .eq("event_type", "page_view")
          .limit(500),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "amazon_click"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "barnes_noble_click"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .in("event_type", [
            "trailer_watch_click",
            "trailer_buy_book_click",
            "trailer_share_click",
          ]),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "product_interest_click"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "coming_soon_preview_click"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "apc_ai_open"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "apc_ad_impression"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "apc_ad_click"),
        supabase
          .from("newsletter_signups")
          .select("*", { count: "exact", head: true })
          .eq("interest", "APCDaily Pay Card"),
        supabase
          .from("visitor_events")
          .select("item_name, event_type")
          .neq("event_type", "page_view")
          .limit(500),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "school_request_conversion"),
        supabase
          .from("visitor_events")
          .select("*", { count: "exact", head: true })
          .eq("event_type", "speaking_request_conversion"),
        supabase
          .from("school_requests")
          .select("name, organization, email, book_title, quantity, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
        supabase
          .from("speaking_requests")
          .select("name, organization, email, event_type, event_date, status, created_at")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      setVisitorCount(visitorResult.count || 0);
      setNewsletterCount(newsletterResult.count || 0);
      setContactCount(contactResult.count || 0);
      setSpeakingCount(speakingResult.count || 0);
      setSchoolCount(schoolResult.count || 0);
      setAmazonClicks(amazonResult.count || 0);
      setBarnesClicks(barnesResult.count || 0);
      setTrailerClicks(trailerResult.count || 0);
      setProductClicks(productResult.count || 0);
      setComingSoonClicks(comingSoonResult.count || 0);
      setApcAiOpens(apcAiOpenResult.count || 0);
      setApcAdImpressions(apcAdImpressionResult.count || 0);
      setApcAdClicks(apcAdClickResult.count || 0);
      setApcAdLeads(apcAdLeadResult.count || 0);
      setSchoolConversions(schoolConversionResult.count || 0);
      setSpeakingConversions(speakingConversionResult.count || 0);
      setLatestSchoolRequests((latestSchoolResult.data as SchoolRequestLead[]) || []);
      setLatestSpeakingRequests((latestSpeakingResult.data as SpeakingRequestLead[]) || []);

      const { data: { session } } = await supabase.auth.getSession();
      if (session?.access_token) {
        try {
          const geoResponse = await fetch("/api/owner/visitor-analytics", {
            headers: { Authorization: `Bearer ${session.access_token}` },
            cache: "no-store",
          });
          if (geoResponse.ok) {
            setGeoSummary({ ...emptyGeoSummary, ...(await geoResponse.json()) });
          }
        } catch {
          setGeoSummary(emptyGeoSummary);
        }
      }

      const pageMap = new Map<string, number>();
      pageResult.data?.forEach((event) => {
        const page = event.page_path || "unknown";
        pageMap.set(page, (pageMap.get(page) || 0) + 1);
      });

      const sortedPages = Array.from(pageMap.entries())
        .map(([page_path, count]) => ({ page_path, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8);

      setTopPages(sortedPages);

      const clickMap = new Map<string, { count: number; event_type: string }>();
      clickItemsResult.data?.forEach((event) => {
        const name = event.item_name || "unknown";
        const type = event.event_type || "unknown";
        const key = `${type}:${name}`;
        const current = clickMap.get(key);
        if (current) {
          clickMap.set(key, { count: current.count + 1, event_type: type });
        } else {
          clickMap.set(key, { count: 1, event_type: type });
        }
      });
      const sortedClicks = Array.from(clickMap.entries())
        .map(([key, value]) => {
          const [, item_name] = key.split(":");
          return { item_name, count: value.count, event_type: value.event_type };
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 8);
      setTopClickedItems(sortedClicks);

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  const stats: StatCard[] = useMemo(
    () => [
      {
        label: "Visitor Events",
        value: visitorCount,
        note: "Total tracked page views and actions",
      },
      {
        label: "Reader Club Signups",
        value: newsletterCount,
        note: "Email leads collected",
      },
      {
        label: "Amazon Clicks",
        value: amazonClicks,
        note: "Book sales traffic",
      },
      {
        label: "Barnes & Noble Clicks",
        value: barnesClicks,
        note: "Book sales traffic",
      },
      {
        label: "Trailer Clicks",
        value: trailerClicks,
        note: "Video marketing engagement",
      },
      {
        label: "Product Clicks",
        value: productClicks,
        note: "Apparel/accessory interest",
      },
      {
        label: "Coming-Soon Clicks",
        value: comingSoonClicks,
        note: "Future book interest",
      },
      {
        label: "APC-AI Opens",
        value: apcAiOpens,
        note: "Visitors opening the website assistant",
      },
      {
        label: "APCDaily Pay Card Ad Clicks",
        value: apcAdClicks,
        note: `${apcAdImpressions} campaign impressions tracked`,
      },
      {
        label: "APCDaily Pay Card Leads",
        value: apcAdLeads,
        note: "Visitors requesting launch announcements",
      },
      {
        label: "Contact Messages",
        value: contactCount,
        note: "General inquiries",
      },
      {
        label: "Speaking Requests",
        value: speakingCount,
        note: "Event and booking leads",
      },
      {
        label: "School Requests",
        value: schoolCount,
        note: "Bulk order and organization leads",
      },
      {
        label: "School Conversions",
        value: schoolConversions,
        note: "School / bulk form submissions tracked",
      },
      {
        label: "Speaking Conversions",
        value: speakingConversions,
        note: "Speaking form submissions tracked",
      },
      {
        label: "Conversion Leads",
        value: newsletterCount + contactCount + speakingCount + schoolCount,
        note: "Total business leads",
      },
    ],
    [
      visitorCount,
      newsletterCount,
      amazonClicks,
      barnesClicks,
      trailerClicks,
      productClicks,
      comingSoonClicks,
      apcAiOpens,
      apcAdImpressions,
      apcAdClicks,
      apcAdLeads,
      contactCount,
      speakingCount,
      schoolCount,
      schoolConversions,
      speakingConversions,
    ]
  );

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/owner-login");
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-8">
        <p className="text-zinc-300">Loading APC Owner Control Center...</p>
      </div>
    );
  }

  if (notice) {
    return (
      <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-8">
        <p className="font-bold text-yellow-300">{notice}</p>
      </div>
    );
  }

  if (!authorized) {
    return null;
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
            Private Dashboard
          </p>
          <h1 className="mt-4 text-5xl font-black">APC Owner Control Center</h1>
          <p className="mt-5 max-w-3xl text-lg text-zinc-400">
            Owner-only control view for worldwide visitors, marketing activity,
            book traffic, sales-funnel engagement, and business leads.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#apc-advertising-manager"
            className="rounded-full bg-[#B82032] px-6 py-3 font-black text-white hover:bg-[#991b2b]"
          >
            Advertising Manager
          </a>
          <button
            onClick={handleLogout}
            className="rounded-full border border-red-700 px-6 py-3 font-black text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((card) => (
          <div
            key={card.label}
            className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6"
          >
            <p className="text-sm font-bold text-zinc-500">{card.label}</p>
            <p className="mt-4 text-5xl font-black">{card.value}</p>
            <p className="mt-3 text-xs uppercase tracking-wide text-yellow-400">
              {card.note}
            </p>
          </div>
        ))}
      </div>

      <CampaignManager />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
          <h2 className="text-2xl font-black">Top Viewed Pages</h2>
          <div className="mt-6 grid gap-3">
            {topPages.length === 0 ? (
              <p className="text-zinc-500">No page views tracked yet.</p>
            ) : (
              topPages.map((page) => (
                <div
                  key={page.page_path}
                  className="flex items-center justify-between rounded-2xl bg-black p-4"
                >
                  <span className="font-bold text-zinc-300">{page.page_path}</span>
                  <span className="rounded-full bg-red-700 px-3 py-1 text-sm font-black">
                    {page.count}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
          <h2 className="text-2xl font-black">Top Clicked Items</h2>
          <div className="mt-6 grid gap-3">
            {topClickedItems.length === 0 ? (
              <p className="text-zinc-500">No funnel clicks tracked yet.</p>
            ) : (
              topClickedItems.map((item) => (
                <div
                  key={`${item.event_type}-${item.item_name}`}
                  className="rounded-2xl bg-black p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-bold text-zinc-300">{item.item_name}</span>
                    <span className="rounded-full bg-red-700 px-3 py-1 text-sm font-black">
                      {item.count}
                    </span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-wide text-yellow-400">
                    {item.event_type.replaceAll("_", " ")}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Worldwide Visitor Activity</h2>
              <p className="mt-2 text-xs leading-5 text-zinc-400">
                Approximate country, state/region, and city based on hosting-provider IP geolocation. This is not GPS or a person's verified identity.
              </p>
            </div>
            <span className="rounded-full bg-red-900/50 px-3 py-2 text-xs font-black text-white">
              {geoSummary.totalLocatedVisits} located visits
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-zinc-400">Top countries · latest 1,000 events</h3>
              <div className="mt-3 grid gap-2">
                {geoSummary.topCountries.length === 0 ? (
                  <p className="text-sm text-zinc-500">No country data yet.</p>
                ) : geoSummary.topCountries.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-xl bg-black p-3">
                    <span className="text-sm font-bold text-zinc-200">{item.label}</span>
                    <span className="rounded-full bg-red-800 px-3 py-1 text-xs font-black">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-zinc-400">Top states / regions · latest 1,000 events</h3>
              <div className="mt-3 grid gap-2">
                {geoSummary.topRegions.length === 0 ? (
                  <p className="text-sm text-zinc-500">No state/region data yet.</p>
                ) : geoSummary.topRegions.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-xl bg-black p-3">
                    <span className="text-sm font-bold text-zinc-200">{item.label}</span>
                    <span className="rounded-full bg-red-800 px-3 py-1 text-xs font-black">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-zinc-400">Devices · latest 1,000 events</h3>
              <div className="mt-3 grid gap-2">
                {geoSummary.topDevices.length === 0 ? (
                  <p className="text-sm text-zinc-500">No device data yet.</p>
                ) : geoSummary.topDevices.map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-xl bg-black p-3">
                    <span className="text-sm font-bold capitalize text-zinc-200">{item.label}</span>
                    <span className="rounded-full bg-red-800 px-3 py-1 text-xs font-black">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-400">Recent visitor activity</h3>
            <div className="mt-3 grid gap-2">
              {geoSummary.recentVisits.length === 0 ? (
                <p className="rounded-xl bg-black p-4 text-sm text-zinc-500">
                  Location records will appear after the private visitor-location migration is run and the site is redeployed on a host that supplies geolocation headers.
                </p>
              ) : geoSummary.recentVisits.slice(0, 10).map((visit, index) => (
                <div key={`${visit.created_at || "visit"}-${index}`} className="rounded-xl bg-black p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-bold text-white">
                      {[visit.city, visit.region, visit.country].filter(Boolean).join(", ") || "Location unavailable"}
                    </p>
                    <span className="text-[11px] text-zinc-400">
                      {formatVisitorTime(visit.created_at, visit.timezone)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {visit.page_path || "/"} · {visit.device_type || "Unknown device"} · {visit.browser || "Unknown browser"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
          <h2 className="text-2xl font-black">Latest School / Bulk Requests</h2>

          <div className="mt-6 grid gap-3">
            {latestSchoolRequests.length === 0 ? (
              <p className="text-zinc-500">No school requests yet.</p>
            ) : (
              latestSchoolRequests.map((request, index) => (
                <div key={index} className="rounded-2xl bg-black p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-black text-white">
                      {request.organization || request.name}
                    </p>
                    <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase">
                      {request.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-400">
                    {request.book_title} • Qty: {request.quantity || "Not listed"}
                  </p>

                  <p className="mt-2 text-xs text-yellow-400">
                    {request.email}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
          <h2 className="text-2xl font-black">Latest Speaking Requests</h2>

          <div className="mt-6 grid gap-3">
            {latestSpeakingRequests.length === 0 ? (
              <p className="text-zinc-500">No speaking requests yet.</p>
            ) : (
              latestSpeakingRequests.map((request, index) => (
                <div key={index} className="rounded-2xl bg-black p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-black text-white">
                      {request.organization || request.name}
                    </p>
                    <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase">
                      {request.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-400">
                    {request.event_type} • {request.event_date || "Date not listed"}
                  </p>

                  <p className="mt-2 text-xs text-yellow-400">
                    {request.email}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <LeadManager />
    </div>
  );
}
