import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";

type BookCardProps = {
  slug?: string;
  title: string;
  status: string;
  category: string;
  description: string;
  coverImage?: string;
  amazonUrl?: string;
  barnesUrl?: string;
};

export default function BookCard({
  slug,
  title,
  status,
  category,
  description,
  coverImage,
  amazonUrl,
  barnesUrl,
}: BookCardProps) {
  const isExplicit = category.toLowerCase().includes("explicit");
  const isComingSoon = status.toLowerCase().includes("coming");
  const bookHref = slug ? `/books/${slug}` : "/books";

  return (
    <div className="apc-card overflow-hidden rounded-3xl">
      <TrackedLink
        href={bookHref}
        eventType="book_card_click"
        itemName={title}
        metadata={{ category, status }}
        className="block"
      >
        <div className="relative h-[430px] w-full bg-zinc-950">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={`${title} book cover`}
              fill
              className="object-cover transition duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center">
              <h3 className="text-3xl font-black uppercase">{title}</h3>
            </div>
          )}

          <div className="absolute left-4 top-4 rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase tracking-wide">
            {status}
          </div>

          {isExplicit && (
            <div className="absolute right-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-black">
              18+
            </div>
          )}
        </div>
      </TrackedLink>

      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-yellow-400">
          {category}
        </p>
        <h3 className="mt-3 text-2xl font-black">{title}</h3>
        {isExplicit && (
          <div className="mt-3 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-3 text-sm text-yellow-200">
            Explicit Content Notice: This title contains mature language and adult
            humor. Viewer discretion is advised.
          </div>
        )}
        <p className="mt-3 text-zinc-400">{description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <TrackedLink
            href={bookHref}
            eventType="book_detail_click"
            itemName={title}
            metadata={{ category, status }}
            className="rounded-full border border-yellow-400 px-5 py-3 text-sm font-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
          >
            View Details
          </TrackedLink>

          {!isComingSoon && (
            <>
              <TrackedLink
                href={amazonUrl || "#"}
                external
                eventType="amazon_click"
                itemName={title}
                metadata={{ category, status }}
                className="rounded-full bg-red-700 px-5 py-3 text-sm font-black hover:bg-red-600"
              >
                Buy on Amazon
              </TrackedLink>
              <TrackedLink
                href={barnesUrl || "#"}
                external
                eventType="barnes_noble_click"
                itemName={title}
                metadata={{ category, status }}
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-black hover:border-yellow-400 hover:text-yellow-400"
              >
                Barnes & Noble
              </TrackedLink>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
