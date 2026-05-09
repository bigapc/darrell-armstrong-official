import ComingSoonCard from "@/components/ComingSoonCard";
import { books } from "@/lib/books";

export default function ComingSoonPage() {
  const comingSoon = books.filter((book) => book.status === "Coming Soon");

  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Preview the Future
        </p>
        <h1 className="mt-4 text-5xl font-black">Coming Soon</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Upcoming books, early previews, cover reveals, and new releases from
          Darrell Armstrong Official.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {comingSoon.map((book) => (
            <ComingSoonCard
              key={book.title}
              title={book.title}
              category={book.category}
              description={book.description}
              coverImage={book.coverImage}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
