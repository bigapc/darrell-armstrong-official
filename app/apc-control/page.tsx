export default function APCControlPage() {
  const cards = [
    "Live Visitors Online",
    "Visitors Today",
    "Top Country",
    "Top State / Region",
    "Top City",
    "Most Viewed Page",
    "Amazon Clicks",
    "Barnes & Noble Clicks",
    "Trailer Views",
    "T-Shirt Views",
    "Accessory Views",
    "Bundle Clicks",
    "Reader Club Signups",
    "Contact Messages",
    "School Requests",
    "Speaking Requests",
  ];

  return (
    <div className="min-h-screen bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Private Dashboard
        </p>
        <h1 className="mt-4 text-5xl font-black">APC Owner Control Center</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Owner-only view for tracking worldwide visitors, sales activity,
          book clicks, trailer engagement, reader signups, and marketing
          performance.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <div
              key={card}
              className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6"
            >
              <p className="text-sm font-bold text-zinc-500">{card}</p>
              <p className="mt-4 text-4xl font-black">
                {index % 3 === 0 ? "0" : "--"}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wide text-yellow-400">
                Tracking ready
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-yellow-500/30 bg-yellow-500/10 p-8">
          <h2 className="text-2xl font-black">Next Dashboard Upgrade</h2>
          <p className="mt-3 text-zinc-300">
            Connect Supabase analytics to track country, state, city, page,
            time, device, browser, referral source, and sales-funnel clicks.
          </p>
        </div>
      </section>
    </div>
  );
}
