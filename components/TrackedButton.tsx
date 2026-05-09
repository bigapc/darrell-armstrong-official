"use client";

import { trackEvent } from "@/lib/trackEvent";

type TrackedButtonProps = {
  children: React.ReactNode;
  className?: string;
  eventType: string;
  itemName?: string;
  metadata?: Record<string, string | number | boolean | null>;
  onClick?: () => void;
};

export default function TrackedButton({
  children,
  className,
  eventType,
  itemName,
  metadata,
  onClick,
}: TrackedButtonProps) {
  async function handleClick() {
    await trackEvent({
      eventType,
      itemName,
      metadata,
    });

    if (onClick) onClick();
  }

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
