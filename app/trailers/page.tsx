export default function TrailersPage() {
  const trailers = [
    "Changing Perception Official Trailer",
    "Running Water Torture Series Preview",
    "Go Car Go Coming Soon Preview",
    "Darrell Armstrong Official Brand Trailer",
  ];

  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Book Trailers
        </p>
        <h1 className="mt-4 text-5xl font-black">Official Book Trailers</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Turn every book trailer into a powerful commercial that builds
          excitement, drives traffic, and pushes visitors toward action.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {trailers.map((trailer) => (
            <div key={trailer} className="apc-card rounded-3xl p-6">
              <div className="flex h-80 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-950">
                <div className="text-center">
                  <p className="text-6xl">▶</p>
                  <h3 className="mt-5 text-2xl font-black">{trailer}</h3>
                  <p className="mt-3 text-sm text-zinc-500">
                    Add YouTube, Vimeo, or uploaded video link here.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="rounded-full bg-red-700 px-5 py-3 text-sm font-black">
                  Watch Trailer
                </button>
                <button className="rounded-full border border-white/20 px-5 py-3 text-sm font-black">
                  Buy Book
                </button>
                <button className="rounded-full border border-yellow-400 px-5 py-3 text-sm font-black text-yellow-400">
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
