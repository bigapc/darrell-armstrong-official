export default function SchoolsPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Schools & Organizations
        </p>
        <h1 className="mt-4 text-5xl font-black">
          Books for Schools, Youth Programs, and Organizations
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Darrell Armstrong's books are designed to spark conversation, support
          personal growth, and create meaningful discussion in classrooms,
          youth programs, and community spaces.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            "Bulk book orders",
            "Author speaking",
            "Youth discussion guides",
            "Community workshops",
            "Reader reflection activities",
            "School partnership requests",
          ].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6 text-xl font-black"
            >
              {item}
            </div>
          ))}
        </div>
        <button className="mt-10 rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600">
          Request School / Organization Info
        </button>
      </section>
    </div>
  );
}
