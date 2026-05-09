import SchoolRequestForm from "@/components/SchoolRequestForm";

export default function SchoolsPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          Schools & Organizations
        </p>

        <h1 className="mt-4 text-5xl font-black leading-tight md:text-6xl">
          Books for Schools, Youth Programs, and Organizations
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
          Darrell Armstrong&apos;s books are designed to spark conversation, support
          personal growth, and create meaningful discussion in classrooms,
          youth programs, book clubs, mentorship programs, and community spaces.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Bulk Book Orders",
              text: "Request multiple copies for classrooms, programs, events, and organizations.",
            },
            {
              title: "Youth Discussion Guides",
              text: "Use the books as conversation starters for growth, reflection, and awareness.",
            },
            {
              title: "Community Workshops",
              text: "Connect books with events, speaking sessions, and community conversations.",
            },
            {
              title: "School Partnerships",
              text: "Build reading, reflection, and purpose-driven activities around the books.",
            },
            {
              title: "Book Clubs",
              text: "Create guided reading experiences for groups, youth, adults, and families.",
            },
            {
              title: "Author Visits",
              text: "Invite Darrell Armstrong for speaking, readings, signings, or discussions.",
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
          <h2 className="text-3xl font-black">Request School / Organization Info</h2>
          <p className="mt-4 max-w-3xl text-zinc-300">
            Use this form for classroom orders, organization orders, bulk book
            requests, youth programs, community groups, and school partnerships.
          </p>
        </div>

        <SchoolRequestForm />
      </section>
    </div>
  );
}
