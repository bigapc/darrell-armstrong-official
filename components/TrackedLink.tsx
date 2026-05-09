"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/trackEvent";

type TrackedLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  eventType: string;
  itemName?: string;
  metadata?: Record<string, string | number | boolean | null>;
  external?: boolean;
};

export default function TrackedLink({
  href,
  children,
  className,
  eventType,
  itemName,
  metadata,
  external = false,
}: TrackedLinkProps) {
  async function handleClick() {
    await trackEvent({
      eventType,
      itemName,
      url: href,
      metadata,
    });
  }

  if (external) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
