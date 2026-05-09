"use client";

import { useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    request_type: "Book Question",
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

    const { error } = await supabase.from("contact_requests").insert({
      ...form,
      status: "new",
    });

    if (error) {
      setNotice("Message failed. Please try again.");
    } else {
      setNotice("Message sent successfully.");
      setForm({
        name: "",
        email: "",
        phone: "",
        request_type: "Book Question",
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
      <input
        className="rounded-xl bg-black p-4"
        placeholder="Name"
        value={form.name}
        onChange={(e) => updateField("name", e.target.value)}
      />
      <input
        className="rounded-xl bg-black p-4"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => updateField("email", e.target.value)}
      />
      <input
        className="rounded-xl bg-black p-4"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => updateField("phone", e.target.value)}
      />
      <select
        className="rounded-xl bg-black p-4"
        value={form.request_type}
        onChange={(e) => updateField("request_type", e.target.value)}
      >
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
        value={form.message}
        onChange={(e) => updateField("message", e.target.value)}
      />
      <button
        disabled={loading}
        className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
      {notice && <p className="font-bold text-yellow-300">{notice}</p>}
    </form>
  );
}
