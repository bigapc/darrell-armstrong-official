"use client";

import Image from "next/image";
import { useState } from "react";

type BookCoverProps = {
  title: string;
  coverImage?: string;
  label?: string;
  className?: string;
};

export default function BookCover({
  title,
  coverImage,
  label = "Official Cover Coming Soon",
  className = "",
}: BookCoverProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(coverImage) && !failed;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#101426] ${className}`}>
      {showImage ? (
        <Image
          src={coverImage as string}
          alt={`${title} book cover`}
          fill
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#B82032] via-[#8e1b2a] to-[#182044] p-7 text-white">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/80">
              Darrell Armstrong Official
            </p>
            <div className="mt-3 h-px w-16 bg-white/70" />
          </div>
          <div className="py-8 text-center">
            <h3 className="text-3xl font-black uppercase leading-tight md:text-4xl">
              {title}
            </h3>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              {label}
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Image
              src="/images/apc-logo.jpg"
              alt="Official Armstrong Pack Company logo"
              width={120}
              height={76}
              className="mb-2 h-10 w-auto object-contain"
              unoptimized
            />
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
              Powered by Armstrong Pack Company
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
