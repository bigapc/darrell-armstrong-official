import BookCard from "@/components/BookCard";
import { books } from "@/lib/books";

export default function BooksPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Books by Darrell Armstrong
        </p>
        <h1 className="mt-4 text-5xl font-black">Books</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Explore available books, platform links, coming-soon titles, and
          previews created to change perceptions and inspire growth.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.title} {...book} />
          ))}
        </div>
      </section>
    </div>
  );
}
