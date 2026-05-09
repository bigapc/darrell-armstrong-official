import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-red-900/40 bg-black">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-4">
        <div>
          <h3 className="text-xl font-black">Darrell Armstrong Official</h3>
          <p className="mt-3 text-sm text-zinc-400">
            Books, apparel, accessories, and inspiration powered by Armstrong
            Pack Company.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-red-400">Shop</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-400">
            <Link href="/books">Books</Link>
            <Link href="/shop">Apparel</Link>
            <Link href="/shop">Accessories</Link>
            <Link href="/coming-soon">Coming Soon</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-red-400">Opportunities</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-400">
            <Link href="/schools">Schools & Organizations</Link>
            <Link href="/speaking">Speaking / Events</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-red-400">APC Mission</h4>
          <p className="mt-3 text-sm text-zinc-400">
            Saving lives and building stronger communities through safety,
            connection, creativity, and purpose.
          </p>
        </div>
      </div>
      <div className="border-t border-zinc-900 px-5 py-5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Darrell Armstrong Official. Powered by
        Armstrong Pack Company.
      </div>
    </footer>
  );
}
