"use client";

import { useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/trackEvent";

export default function ReaderClubForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("All Updates");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!isSupabaseConfigured) {
      setMessage("Supabase is not configured yet. Add real keys in .env.local.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("newsletter_signups").insert({
      name,
      email,
      interest,
    });

    if (error) {
      setMessage("Something went wrong. Please try again.");
    } else {
      await trackEvent({
        eventType: "reader_club_conversion",
        itemName: email,
        metadata: { interest },
      });
      setMessage("You are now part of the APC Reader Club.");
      setName("");
      setEmail("");
      setInterest("All Updates");
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-4">
      <input
        className="rounded-full border border-white/20 bg-black px-5 py-4 text-white outline-none"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="rounded-full border border-white/20 bg-black px-5 py-4 text-white outline-none"
        placeholder="Email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select
        className="rounded-full border border-white/20 bg-black px-5 py-4 text-white outline-none"
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      >
        <option>All Updates</option>
        <option>Books</option>
        <option>Apparel</option>
        <option>Book Trailers</option>
        <option>School Orders</option>
        <option>Speaking</option>
        <option>APCDaily Pay Card</option>
      </select>
      <button
        disabled={loading}
        className="rounded-full bg-[#B82032] px-5 py-4 font-black text-white disabled:opacity-60"
      >
        {loading ? "Joining..." : "Join Now"}
      </button>
      {message && (
        <p className="text-sm font-bold text-white md:col-span-4">
          {message}
        </p>
      )}
    </form>
  );
}
