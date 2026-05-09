import Link from "next/link";
import { books } from "@/lib/books";
import { products } from "@/lib/products";
import BookCard from "@/components/BookCard";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredBooks = books.slice(0, 3);
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="apc-gradient">
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Powered by Armstrong Pack Company
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Read the Message.{" "}
              <span className="text-red-500">Wear the Mission.</span>{" "}
              <span className="text-yellow-400">Join the Movement.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Explore books, inspirational apparel, accessories, book trailers,
              and coming-soon releases from Darrell Armstrong. Built as a
              powerful sales funnel for readers, supporters, schools, and
              organizations.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/books"
                className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600"
              >
                Shop Books
              </Link>
              <Link
                href="/trailers"
                className="rounded-full border border-white/20 px-7 py-4 font-black hover:border-yellow-400 hover:text-yellow-400"
              >
                Watch Trailers
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-red-700 px-7 py-4 font-black hover:bg-red-700"
              >
                Shop Apparel
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-red-900/50 bg-black/70 p-6 shadow-2xl">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-red-950 via-black to-zinc-950 p-8">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-yellow-400">
                Official Platform
              </p>
              <h2 className="mt-6 text-4xl font-black">
                Darrell Armstrong Official
              </h2>
              <p className="mt-4 text-zinc-300">
                Books • Apparel • Accessories • Media • Inspiration
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  "Amazon & Barnes Noble book traffic",
                  "Book trailer promotions",
                  "Inspirational merch funnel",
                  "Reader Club lead capture",
                  "APC Owner Control Center",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 font-semibold text-zinc-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Featured Books
            </p>
            <h2 className="mt-3 text-4xl font-black">
              Start With the Books
            </h2>
          </div>
          <Link href="/books" className="font-bold text-yellow-400">
            View all books →
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredBooks.map((book) => (
            <BookCard key={book.title} {...book} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="rounded-[2rem] border border-yellow-500/30 bg-yellow-500/10 p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.35em] text-yellow-400">
                Official Book Trailers
              </p>
              <h2 className="mt-4 text-4xl font-black">
                Turn every trailer into a commercial.
              </h2>
              <p className="mt-5 text-zinc-300">
                Your book trailers should push visitors toward buying,
                subscribing, sharing, and joining the APC Reader Club.
              </p>
            </div>
            <div className="flex items-center justify-center rounded-3xl border border-zinc-800 bg-black p-10 text-center">
              <div>
                <p className="text-6xl">▶</p>
                <h3 className="mt-5 text-2xl font-black">
                  Book Trailer Showcase
                </h3>
                <Link
                  href="/trailers"
                  className="mt-6 inline-block rounded-full bg-red-700 px-6 py-3 font-black hover:bg-red-600"
                >
                  Watch Trailers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Wear the Message
            </p>
            <h2 className="mt-3 text-4xl font-black">
              Apparel, Accessories & Bundles
            </h2>
          </div>
          <Link href="/shop" className="font-bold text-yellow-400">
            Shop all products →
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="rounded-[2rem] bg-red-700 p-8 text-center md:p-14">
          <h2 className="text-4xl font-black">
            Join the APC Reader Club
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-red-50">
            Get book updates, new product drops, trailer releases, coming-soon
            previews, school resources, and exclusive APC offers.
          </p>
          <form className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-3">
            <input
              className="rounded-full border border-white/20 bg-black px-5 py-4 text-white outline-none"
              placeholder="Name"
            />
            <input
              className="rounded-full border border-white/20 bg-black px-5 py-4 text-white outline-none"
              placeholder="Email"
            />
            <button className="rounded-full bg-yellow-400 px-5 py-4 font-black text-black">
              Join Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
