import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#B82032]/40 bg-[#08090e]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-4">
        <div>
          <BrandLogo />
          <h3 className="mt-4 text-lg font-black text-white">Darrell Armstrong Official</h3>
          <p className="mt-3 text-sm leading-6 text-white/55">
            Books, apparel, accessories, and inspiration. Powered by Armstrong Pack Company.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-[#e06b79]">Explore</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/60">
            <Link href="/books">Books</Link>
            <Link href="/shop">Apparel & Accessories</Link>
            <Link href="/trailers">Book Trailers</Link>
            <Link href="/coming-soon">Coming Soon</Link>
            <Link href="/reader-club">Reader Club</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-[#e06b79]">APC</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/60">
            <Link href="/apcdaily-pay-card">APCDaily Pay Card</Link>
            <Link href="/schools">Schools & Organizations</Link>
            <Link href="/speaking">Speaking / Events</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Notice</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-[#e06b79]">Our Mission</h4>
          <p className="mt-3 text-sm leading-6 text-white/65">
            Saving Lives And Building Stronger Communities.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Darrell Armstrong Official. Powered by Armstrong Pack Company.
      </div>
    </footer>
  );
}
