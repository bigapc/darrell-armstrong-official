export default function ContactPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-5xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Contact
        </p>
        <h1 className="mt-4 text-5xl font-black">Contact Darrell Armstrong Official</h1>
        <p className="mt-5 text-lg text-zinc-400">
          Use this form for book questions, product inquiries, school requests,
          media opportunities, or speaking events.
        </p>
        <form className="mt-12 grid gap-4 rounded-3xl border border-red-900/40 bg-zinc-950 p-8">
          <input className="rounded-xl bg-black p-4" placeholder="Name" />
          <input className="rounded-xl bg-black p-4" placeholder="Email" />
          <input className="rounded-xl bg-black p-4" placeholder="Phone" />
          <select className="rounded-xl bg-black p-4">
            <option>Book Question</option>
            <option>Product Question</option>
            <option>School / Bulk Order</option>
            <option>Speaking / Event</option>
            <option>Media / Interview</option>
            <option>Other</option>
          </select>
          <textarea
            className="min-h-40 rounded-xl bg-black p-4"
            placeholder="Message"
          />
          <button className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
