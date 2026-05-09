export default function SpeakingPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Speaking / Events
        </p>
        <h1 className="mt-4 text-5xl font-black">
          Book Darrell Armstrong
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Invite Darrell for author talks, school events, youth empowerment
          sessions, community conversations, book signings, interviews, and
          brand appearances.
        </p>
        <form className="mt-12 grid gap-4 rounded-3xl border border-red-900/40 bg-zinc-950 p-8">
          <input className="rounded-xl bg-black p-4" placeholder="Name" />
          <input className="rounded-xl bg-black p-4" placeholder="Organization" />
          <input className="rounded-xl bg-black p-4" placeholder="Email" />
          <input className="rounded-xl bg-black p-4" placeholder="Phone" />
          <input className="rounded-xl bg-black p-4" placeholder="Event Date" />
          <textarea
            className="min-h-40 rounded-xl bg-black p-4"
            placeholder="Tell us about the event"
          />
          <button className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600">
            Submit Speaking Request
          </button>
        </form>
      </section>
    </div>
  );
}
