import Link from "next/link";

export default function OwnerLoginPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Owner Access
        </p>
        <h1 className="mt-4 text-5xl font-black">APC Owner Login</h1>
        <p className="mt-5 text-zinc-400">
          Private owner access for Darrell Armstrong and Armstrong Pack Company.
        </p>
        <div className="mt-10 rounded-3xl border border-red-900/40 bg-zinc-950 p-8">
          <input
            className="w-full rounded-xl bg-black p-4"
            placeholder="Owner Email"
          />
          <input
            className="mt-4 w-full rounded-xl bg-black p-4"
            placeholder="Password / Login Code"
            type="password"
          />
          <Link
            href="/apc-control"
            className="mt-6 block rounded-full bg-red-700 px-7 py-4 text-center font-black hover:bg-red-600"
          >
            Enter APC Control Center
          </Link>
          <p className="mt-4 text-xs text-zinc-500">
            Full Supabase authentication will be connected in the next phase.
          </p>
        </div>
      </section>
    </div>
  );
}
