"use client";

import { useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/trackEvent";

export default function SpeakingRequestForm() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    event_date: "",
    event_type: "Author Talk",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setNotice("");

    if (!isSupabaseConfigured) {
      setNotice("Supabase is not configured yet. Add real keys in .env.local.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("speaking_requests").insert({
      ...form,
      status: "new",
    });

    if (error) {
      setNotice("Speaking request failed. Please try again.");
    } else {
      await trackEvent({
        eventType: "speaking_request_conversion",
        itemName: form.organization || form.name,
        metadata: {
          event_type: form.event_type,
          event_date: form.event_date,
        },
      });

      setNotice("Your speaking / event request has been submitted.");
      setForm({
        name: "",
        organization: "",
        email: "",
        phone: "",
        event_date: "",
        event_type: "Author Talk",
        message: "",
      });
    }

    setLoading(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-12 grid gap-4 rounded-3xl border border-red-900/40 bg-zinc-950 p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Your Name"
          required
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
        />

        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Organization / Event Host"
          value={form.organization}
          onChange={(e) => updateField("organization", e.target.value)}
        />

        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Email"
          type="email"
          required
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
        />

        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => updateField("phone", e.target.value)}
        />

        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Event Date"
          type="date"
          value={form.event_date}
          onChange={(e) => updateField("event_date", e.target.value)}
        />

        <select
          className="rounded-xl bg-black p-4 text-white outline-none"
          value={form.event_type}
          onChange={(e) => updateField("event_type", e.target.value)}
        >
          <option>Author Talk</option>
          <option>Book Signing</option>
          <option>School Visit</option>
          <option>Youth Empowerment Session</option>
          <option>Community Event</option>
          <option>Podcast / Interview</option>
          <option>Workshop</option>
          <option>Virtual Event</option>
          <option>Other</option>
        </select>
      </div>

      <textarea
        className="min-h-40 rounded-xl bg-black p-4 text-white outline-none"
        placeholder="Tell us about the event, audience, location, date, and what you would like Darrell to speak about."
        value={form.message}
        onChange={(e) => updateField("message", e.target.value)}
      />

      <button
        disabled={loading}
        className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600 disabled:opacity-60"
      >
        {loading ? "Submitting Request..." : "Submit Speaking Request"}
      </button>

      {notice && (
        <p className="rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-4 font-bold text-yellow-300">
          {notice}
        </p>
      )}
    </form>
  );
}
