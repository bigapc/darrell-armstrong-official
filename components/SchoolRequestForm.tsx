"use client";

import { useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/trackEvent";

export default function SchoolRequestForm() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    book_title: "Changing Perception",
    quantity: "",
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

    const { error } = await supabase.from("school_requests").insert({
      ...form,
      status: "new",
    });

    if (error) {
      setNotice("Request failed. Please check your information and try again.");
    } else {
      await trackEvent({
        eventType: "school_request_conversion",
        itemName: form.organization || form.name,
        metadata: {
          book_title: form.book_title,
          quantity: form.quantity,
        },
      });

      setNotice("Your school / organization request has been submitted.");
      setForm({
        name: "",
        organization: "",
        email: "",
        phone: "",
        book_title: "Changing Perception",
        quantity: "",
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
          placeholder="School / Organization"
          required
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

        <select
          className="rounded-xl bg-black p-4 text-white outline-none"
          value={form.book_title}
          onChange={(e) => updateField("book_title", e.target.value)}
        >
          <option>Changing Perception</option>
          <option>Running Water Torture, Vol. 1</option>
          <option>Running Water Torture, Vol. 2</option>
          <option>Running Water Torture, Vol. 3</option>
          <option>Go Car Go</option>
          <option>Multiple Books</option>
          <option>Not Sure Yet</option>
        </select>

        <input
          className="rounded-xl bg-black p-4 text-white outline-none"
          placeholder="Estimated Quantity"
          value={form.quantity}
          onChange={(e) => updateField("quantity", e.target.value)}
        />
      </div>

      <textarea
        className="min-h-40 rounded-xl bg-black p-4 text-white outline-none"
        placeholder="Tell us about your school, youth program, organization, book club, or bulk order request."
        value={form.message}
        onChange={(e) => updateField("message", e.target.value)}
      />

      <button
        disabled={loading}
        className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600 disabled:opacity-60"
      >
        {loading ? "Submitting Request..." : "Submit School / Bulk Order Request"}
      </button>

      {notice && (
        <p className="rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-4 font-bold text-yellow-300">
          {notice}
        </p>
      )}
    </form>
  );
}
