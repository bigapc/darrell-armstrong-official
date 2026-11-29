import BookCover from "@/components/BookCover";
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
  const hasAmazonLink = Boolean(amazonUrl && amazonUrl !== "#");
  const hasBarnesLink = Boolean(barnesUrl && barnesUrl !== "#");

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
          <BookCover title={title} coverImage={coverImage} label={isComingSoon ? "Official Cover Coming Soon" : "Official Cover Being Added"} />

          <div className="absolute left-4 top-4 rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase tracking-wide">
            {status}
          </div>

          {isExplicit && (
            <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-black text-[#182044]">
              18+
            </div>
          )}
        </div>
      </TrackedLink>

      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-white">
          {category}
        </p>
        <h3 className="mt-3 text-2xl font-black">{title}</h3>
        {isExplicit && (
          <div className="mt-3 rounded-xl border border-[#B82032]/40 bg-[#B82032]/10 p-3 text-sm text-white/85">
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
            className="rounded-full border border-[#B82032] px-5 py-3 text-sm font-black text-white hover:bg-[#B82032]"
          >
            View Details
          </TrackedLink>

          {!isComingSoon && hasAmazonLink && (
            <TrackedLink
              href={amazonUrl as string}
              external
              eventType="amazon_click"
              itemName={title}
              metadata={{ category, status }}
              className="rounded-full bg-[#B82032] px-5 py-3 text-sm font-black hover:bg-[#991b2b]"
            >
              Buy on Amazon
            </TrackedLink>
          )}
          {!isComingSoon && hasBarnesLink && (
            <TrackedLink
              href={barnesUrl as string}
              external
              eventType="barnes_noble_click"
              itemName={title}
              metadata={{ category, status }}
              className="rounded-full border border-white/20 px-5 py-3 text-sm font-black hover:border-[#B82032] hover:text-white"
            >
              Barnes & Noble
            </TrackedLink>
          )}
          {!isComingSoon && !hasAmazonLink && !hasBarnesLink && (
            <p className="w-full text-xs text-white/55">
              Retailer purchase links are being added.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
