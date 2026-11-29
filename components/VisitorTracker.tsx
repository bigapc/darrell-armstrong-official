"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/trackEvent";

export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    void trackEvent({ eventType: "page_view" });
  }, [pathname]);

  return null;
}
