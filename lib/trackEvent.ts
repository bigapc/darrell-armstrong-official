import { isSupabaseConfigured, supabase } from "@/lib/supabase";

function getDeviceType() {
  if (typeof navigator === "undefined") return "unknown";
  const userAgent = navigator.userAgent.toLowerCase();
  if (/mobile|android|iphone|ipod/.test(userAgent)) return "mobile";
  if (/ipad|tablet/.test(userAgent)) return "tablet";
  return "desktop";
}

function getBrowser() {
  if (typeof navigator === "undefined") return "unknown";
  const userAgent = navigator.userAgent;
  if (userAgent.includes("Edg")) return "Edge";
  if (userAgent.includes("Chrome")) return "Chrome";
  if (userAgent.includes("Safari")) return "Safari";
  if (userAgent.includes("Firefox")) return "Firefox";
  return "Other";
}

function getSessionId() {
  const key = "apc_session_id";
  let sessionId = localStorage.getItem(key);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem(key, sessionId);
  }
  return sessionId;
}

type TrackEventInput = {
  eventType: string;
  itemName?: string;
  url?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export async function trackEvent({
  eventType,
  itemName,
  url,
  metadata,
}: TrackEventInput) {
  if (typeof window === "undefined") return;
  if (!isSupabaseConfigured) return;

  const payload = {
    session_id: getSessionId(),
    event_type: eventType,
    page_path: window.location.pathname,
    item_name: itemName || null,
    url: url || null,
    device_type: getDeviceType(),
    browser: getBrowser(),
    referrer: document.referrer || "direct",
    metadata: metadata || {},
  };

  try {
    const { error } = await supabase.from("visitor_events").insert(payload);
    if (error) console.error("Visitor event tracking error:", error.message);
  } catch (error) {
    console.error("Visitor event tracking error:", error);
  }

  // Approximate country/region/city is collected server-side from hosting headers.
  // The location collector stores no visitor IP address and is private to the owner.
  try {
    await fetch("/api/track-geo-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Basic visitor tracking remains available if private location analytics are not configured.
  }
}
