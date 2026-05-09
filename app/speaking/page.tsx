import SpeakingRequestForm from "@/components/SpeakingRequestForm";

export default function SpeakingPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Speaking / Events
        </p>

        <h1 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
          Book Darrell Armstrong
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
          Invite Darrell for author talks, school events, youth empowerment
          sessions, community conversations, book signings, interviews,
          workshops, and brand appearances.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Author Talks",
              text: "Book-centered talks for readers, schools, organizations, and community events.",
            },
            {
              title: "Youth Empowerment",
              text: "Purpose-driven sessions focused on growth, choices, confidence, and perception.",
            },
            {
              title: "Book Signings",
              text: "In-person or virtual book events connected to sales, community, and brand growth.",
            },
            {
              title: "School Visits",
              text: "Classroom, assembly, mentorship, and youth program appearances.",
            },
            {
              title: "Podcast / Interviews",
              text: "Media appearances, interviews, author spotlights, and brand conversations.",
            },
            {
              title: "Workshops",
              text: "Interactive sessions for reflection, writing, entrepreneurship, and personal growth.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6"
            >
              <h3 className="text-xl font-black text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] border border-yellow-500/30 bg-yellow-500/10 p-8">
          <h2 className="text-3xl font-black">Request Darrell for an Event</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            Use this form to request Darrell Armstrong for author events,
            schools, community programs, interviews, speaking engagements, or
            brand appearances.
          </p>
        </div>

        <SpeakingRequestForm />
      </section>
    </div>
  );
}
