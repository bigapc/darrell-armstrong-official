import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-5xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Contact
        </p>
        <h1 className="mt-4 text-5xl font-black">
          Contact Darrell Armstrong Official
        </h1>
        <p className="mt-5 text-lg text-zinc-400">
          Use this form for book questions, product inquiries, school requests,
          media opportunities, or speaking events.
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
