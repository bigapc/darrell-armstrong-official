import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBookBySlug, books } from "@/lib/books";
import TrackedLink from "@/components/TrackedLink";

type BookPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return books.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    return {
      title: "Book Not Found | Darrell Armstrong Official",
    };
  }

  return {
    title: `${book.title} | Darrell Armstrong Official`,
    description: book.description,
  };
}

export default async function BookDetailPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const isComingSoon = book.status.toLowerCase().includes("coming");
  const isExplicit = book.category.toLowerCase().includes("explicit");

  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-red-900/40 bg-zinc-950">
              <div className="relative h-[680px] w-full">
                <Image
                  src={book.coverImage}
                  alt={`${book.title} book cover`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              {book.status}
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight md:text-7xl">
              {book.title}
            </h1>

            <p className="mt-4 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
              {book.category}
            </p>

            {isExplicit && (
              <div className="mt-6 rounded-2xl border border-yellow-500/40 bg-yellow-500/10 p-5 text-yellow-100">
                <h2 className="font-black">18+ Explicit Content Notice</h2>
                <p className="mt-2 text-sm leading-6">
                  This title contains mature language and adult humor. This book
                  should remain separate from youth, school, family, and
                  educational sections.
                </p>
              </div>
            )}

            <p className="mt-8 text-xl leading-9 text-zinc-300">
              {book.longDescription}
            </p>

            <div className="mt-8 rounded-3xl border border-yellow-500/30 bg-yellow-500/10 p-6">
              <p className="text-xl font-black italic text-yellow-200">
                &ldquo;{book.featuredQuote}&rdquo;
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
                <p className="text-sm font-black uppercase tracking-wide text-red-400">
                  Audience
                </p>
                <p className="mt-3 text-zinc-300">{book.audience}</p>
              </div>

              <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
                <p className="text-sm font-black uppercase tracking-wide text-red-400">
                  Platform
                </p>
                <p className="mt-3 text-zinc-300">
                  Darrell Armstrong Official, powered by Armstrong Pack Company.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {!isComingSoon && (
                <>
                  <TrackedLink
                    href={book.amazonUrl}
                    external
                    eventType="amazon_click"
                    itemName={book.title}
                    metadata={{ source: "book_detail_page" }}
                    className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600"
                  >
                    Buy on Amazon
                  </TrackedLink>

                  <TrackedLink
                    href={book.barnesUrl}
                    external
                    eventType="barnes_noble_click"
                    itemName={book.title}
                    metadata={{ source: "book_detail_page" }}
                    className="rounded-full border border-white/20 px-7 py-4 font-black hover:border-yellow-400 hover:text-yellow-400"
                  >
                    Buy on Barnes & Noble
                  </TrackedLink>
                </>
              )}

              {isComingSoon && (
                <TrackedLink
                  href="/coming-soon"
                  eventType="coming_soon_preview_click"
                  itemName={book.title}
                  metadata={{ source: "book_detail_page" }}
                  className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600"
                >
                  Join Coming Soon List
                </TrackedLink>
              )}

              <TrackedLink
                href={book.trailerUrl}
                eventType="book_trailer_link_click"
                itemName={book.title}
                metadata={{ source: "book_detail_page" }}
                className="rounded-full border border-yellow-400 px-7 py-4 font-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
              >
                Watch Trailer
              </TrackedLink>

              <TrackedLink
                href="/contact"
                eventType="book_contact_click"
                itemName={book.title}
                metadata={{ source: "book_detail_page" }}
                className="rounded-full border border-red-700 px-7 py-4 font-black hover:bg-red-700"
              >
                Contact About This Book
              </TrackedLink>
            </div>

            {!isExplicit && (
              <div className="mt-12 rounded-[2rem] border border-red-900/40 bg-zinc-950 p-8">
                <h2 className="text-3xl font-black">
                  Schools, Organizations & Bulk Orders
                </h2>
                <p className="mt-4 text-zinc-400">
                  Interested in using this book for a school, youth program,
                  community organization, book club, or group discussion? Contact
                  Darrell Armstrong Official for details.
                </p>

                <TrackedLink
                  href="/schools"
                  eventType="school_interest_click"
                  itemName={book.title}
                  metadata={{ source: "book_detail_page" }}
                  className="mt-6 inline-block rounded-full bg-red-700 px-6 py-3 font-black hover:bg-red-600"
                >
                  Request School / Organization Info
                </TrackedLink>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
