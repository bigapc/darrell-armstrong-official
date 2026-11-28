import BookCover from "@/components/BookCover";
import TrackedLink from "@/components/TrackedLink";

type ComingSoonCardProps = {
  title: string;
  category: string;
  description: string;
  coverImage?: string;
};

export default function ComingSoonCard({
  title,
  category,
  description,
  coverImage,
}: ComingSoonCardProps) {
  const isExplicit = category.toLowerCase().includes("explicit");

  return (
    <div className="overflow-hidden rounded-3xl border border-red-900/40 bg-zinc-950">
      <div className="relative h-[430px] w-full bg-black">
        <BookCover title={title} coverImage={coverImage} />
        <div className="absolute left-4 top-4 rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase tracking-wide">
          Coming Soon
        </div>
        {isExplicit && (
          <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-black text-[#182044]">
            18+
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white">
          {category}
        </p>
        <h3 className="mt-3 text-2xl font-black">{title}</h3>
        {isExplicit && (
          <div className="mt-4 rounded-xl border border-[#B82032]/40 bg-[#B82032]/10 p-3 text-sm text-white/85">
            18+ / Explicit Content Preview
          </div>
        )}
        <p className="mt-4 text-zinc-400">{description}</p>
        <TrackedLink
          href="/coming-soon"
          eventType="coming_soon_preview_click"
          itemName={title}
          metadata={{ category }}
          className="mt-6 inline-block rounded-full border border-red-700 px-5 py-3 text-sm font-black hover:bg-red-700"
        >
          Preview Coming Soon
        </TrackedLink>
      </div>
    </div>
  );
}
