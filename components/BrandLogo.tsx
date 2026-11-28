"use client";

import Image from "next/image";
import { useState } from "react";

type BrandLogoProps = {
  variant?: "mark" | "banner";
  className?: string;
};

export default function BrandLogo({ variant = "mark", className = "" }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const src = variant === "banner" ? "/images/apc-brand-banner.jpg" : "/images/apc-logo.png";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {!failed ? (
        <Image
          src={src}
          alt="Official Armstrong Pack Company logo"
          width={variant === "banner" ? 220 : 64}
          height={variant === "banner" ? 130 : 64}
          className={variant === "banner" ? "h-14 w-auto object-contain" : "h-12 w-12 rounded-full object-contain"}
          onError={() => setFailed(true)}
          unoptimized
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#B82032] text-lg font-black text-[#182044]">
          AP
        </div>
      )}
      <div className="leading-tight">
        <div className="font-serif text-sm font-bold uppercase tracking-[0.08em] text-white">
          Armstrong Pack
        </div>
        <div className="mt-1 border-t border-[#B82032] pt-1 text-[9px] uppercase tracking-[0.42em] text-white/75">
          Company
        </div>
      </div>
    </div>
  );
}
