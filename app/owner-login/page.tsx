"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export default function OwnerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setNotice("");

    if (!isSupabaseConfigured) {
      setNotice("Supabase is not configured yet. Add real keys in .env.local.");
      setLoading(false);
      return;
    }

    const ownerEmail = process.env.NEXT_PUBLIC_OWNER_EMAIL;
    if (email.toLowerCase() !== ownerEmail?.toLowerCase()) {
      setNotice("Access denied. APC Owner access only.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setNotice("Login failed. Check your owner email and password.");
      setLoading(false);
      return;
    }

    router.push("/apc-control");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-black">
      <section className="mx-auto max-w-xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Owner Access
        </p>
        <h1 className="mt-4 text-5xl font-black">APC Owner Login</h1>
        <p className="mt-5 text-zinc-400">
          Private access for Darrell Armstrong and Armstrong Pack Company.
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-10 rounded-3xl border border-red-900/40 bg-zinc-950 p-8"
        >
          <input
            className="w-full rounded-xl bg-black p-4 text-white outline-none"
            placeholder="Owner Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="mt-4 w-full rounded-xl bg-black p-4 text-white outline-none"
            placeholder="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            disabled={loading}
            className="mt-6 w-full rounded-full bg-red-700 px-7 py-4 text-center font-black hover:bg-red-600 disabled:opacity-60"
          >
            {loading ? "Checking Access..." : "Enter APC Control Center"}
          </button>
          {notice && (
            <p className="mt-4 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-3 text-sm font-bold text-yellow-300">
              {notice}
            </p>
          )}
          <p className="mt-4 text-xs text-zinc-500">
            Owner-only dashboard access. Unauthorized users are blocked.
          </p>
        </form>
      </section>
    </div>
  );
}
