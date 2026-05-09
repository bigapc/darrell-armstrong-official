import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "Shop", href: "/shop" },
  { label: "Trailers", href: "/trailers" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Schools", href: "/schools" },
  { label: "Speaking", href: "/speaking" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-red-900/40 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="group">
          <div className="text-lg font-black uppercase tracking-wide text-white">
            Darrell Armstrong
          </div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
            Powered by APC
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-zinc-300 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-red-400">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/owner-login"
          className="rounded-full border border-red-700 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"
        >
          Owner Login
        </Link>
      </div>
    </header>
  );
}
