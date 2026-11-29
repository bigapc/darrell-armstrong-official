import Link from "next/link";

export const metadata = {
  title: "APCDaily Pay Card | Coming Soon",
  description:
    "Follow the APCDaily Pay Card concept from Armstrong Pack Company. Join the list for official development and launch announcements.",
};

export default function APCDailyPayCardPage() {
  return (
    <div className="min-h-screen bg-[#08090e] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#B82032] via-[#8d1929] to-[#182044] px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-white/80">
            Armstrong Pack Company presents
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            APCDaily Pay Card
          </h1>
          <p className="mt-5 text-2xl font-black uppercase tracking-[0.18em] text-white">
            Coming Soon
          </p>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85">
            A new APC concept is in development. Follow the journey and be among
            the first to receive official announcements as the concept evolves.
          </p>
          <Link
            href="/reader-club"
            className="mt-9 inline-flex rounded-full bg-white px-7 py-4 font-black text-[#182044] hover:bg-white/90"
          >
            Join the APC Reader Club
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#B82032]">
              The concept
            </p>
            <h2 className="mt-4 text-3xl font-black">
              Follow the next APC innovation.
            </h2>
            <p className="mt-5 leading-8 text-white/70">
              APCDaily Pay Card is being explored as a branded product concept
              connected to the broader APC vision. Product design, partnerships,
              features, eligibility, and availability have not been finalized.
              Official details will be published here when confirmed.
            </p>
          </div>
          <div className="rounded-3xl border border-[#B82032]/40 bg-[#151927] p-8">
            <span className="rounded-full border border-[#B82032] px-3 py-1 text-xs font-black uppercase text-white">
              Development update list
            </span>
            <h2 className="mt-5 text-2xl font-black">
              Hear about official announcements first.
            </h2>
            <p className="mt-4 leading-7 text-white/65">
              Join the APC Reader Club and select APCDaily Pay Card updates to
              receive launch news when it becomes available.
            </p>
            <Link
              href="/reader-club"
              className="mt-7 inline-flex rounded-full bg-[#B82032] px-6 py-3 font-black text-white hover:bg-[#991b2b]"
            >
              Get APC updates
            </Link>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-black/40 p-6 text-sm leading-7 text-white/55">
          Important notice: APCDaily Pay Card is a coming-soon concept only. It
          is not currently a bank account, credit card, debit card, payment
          service, or financial product available to purchase, apply for,
          activate, or use. No payments or applications are being accepted.
          Features, partnerships, and launch timing may change.
        </div>
      </section>
    </div>
  );
}
