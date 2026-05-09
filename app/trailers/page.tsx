import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";
import { trailers } from "@/lib/trailers";

export default function TrailersPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Book Trailers
        </p>
        <h1 className="mt-4 text-5xl font-black">Official Book Trailers</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Turn every book trailer into a powerful commercial that builds
          excitement, drives traffic, and pushes visitors toward action.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {trailers.map((trailer) => (
            <div key={trailer.title} className="apc-card overflow-hidden rounded-3xl">
              <div className="relative h-80 w-full bg-zinc-950">
                {trailer.videoUrl ? (
                  <iframe
                    src={trailer.videoUrl}
                    title={trailer.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : trailer.thumbnail ? (
                  <Image
                    src={trailer.thumbnail}
                    alt={trailer.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-center">
                    <div>
                      <p className="text-6xl">▶</p>
                      <h3 className="mt-5 text-2xl font-black">{trailer.title}</h3>
                    </div>
                  </div>
                )}
                {!trailer.videoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="rounded-full bg-red-700 px-6 py-4 text-xl font-black">
                      ▶ Preview
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-yellow-400">
                  {trailer.book}
                </p>
                <h3 className="mt-3 text-2xl font-black">{trailer.title}</h3>
                <p className="mt-3 text-zinc-400">{trailer.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <TrackedLink
                    href={trailer.videoUrl || "#"}
                    external={Boolean(trailer.videoUrl)}
                    eventType="trailer_watch_click"
                    itemName={trailer.title}
                    metadata={{ book: trailer.book }}
                    className="rounded-full bg-red-700 px-5 py-3 text-sm font-black"
                  >
                    Watch Trailer
                  </TrackedLink>
                  <TrackedLink
                    href="/books"
                    eventType="trailer_buy_book_click"
                    itemName={trailer.title}
                    metadata={{ book: trailer.book }}
                    className="rounded-full border border-white/20 px-5 py-3 text-sm font-black"
                  >
                    View Book
                  </TrackedLink>
                  <TrackedLink
                    href="#"
                    eventType="trailer_share_click"
                    itemName={trailer.title}
                    metadata={{ book: trailer.book }}
                    className="rounded-full border border-yellow-400 px-5 py-3 text-sm font-black text-yellow-400"
                  >
                    Share
                  </TrackedLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
