import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "Shop", href: "/shop" },
  { label: "Trailers", href: "/trailers" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Reader Club", href: "/reader-club" },
  { label: "APCDaily Pay Card", href: "/apcdaily-pay-card" },
  { label: "Schools", href: "/schools" },
  { label: "Speaking", href: "/speaking" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#B82032]/50 bg-[#08090e]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3">
        <Link href="/" aria-label="Darrell Armstrong Official home" className="shrink-0">
          <BrandLogo />
        </Link>
        <nav className="hidden items-center gap-5 text-xs font-bold text-white/80 xl:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#f0a9b2]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/owner-login"
          className="shrink-0 rounded-full border border-[#B82032] px-4 py-2 text-xs font-black text-white transition hover:bg-[#B82032]"
        >
          Owner Login
        </Link>
      </div>
    </header>
  );
}
