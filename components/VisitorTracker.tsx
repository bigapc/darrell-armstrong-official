"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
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

export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    async function trackPageView() {
      if (!isSupabaseConfigured) return;

      const session_id = getSessionId();
      await supabase.from("visitor_events").insert({
        session_id,
        event_type: "page_view",
        page_path: pathname,
        device_type: getDeviceType(),
        browser: getBrowser(),
        referrer: document.referrer || "direct",
      });
    }

    trackPageView();
  }, [pathname]);

  return null;
}
