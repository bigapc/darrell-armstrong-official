type ComingSoonCardProps = {
  title: string;
  category: string;
  description: string;
};

export default function ComingSoonCard({
  title,
  category,
  description,
}: ComingSoonCardProps) {
  const isExplicit = category.toLowerCase().includes("explicit");

  return (
    <div className="rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
      <div className="mb-5 rounded-2xl border border-zinc-800 bg-black p-6 text-center">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-red-500">
          Coming Soon
        </p>
        <h3 className="mt-5 text-3xl font-black uppercase">{title}</h3>
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
          {category}
        </p>
      </div>
      {isExplicit && (
        <div className="mb-4 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-3 text-sm text-yellow-200">
          18+ / Explicit Content Preview
        </div>
      )}
      <p className="text-zinc-400">{description}</p>
      <button className="mt-6 rounded-full border border-red-700 px-5 py-3 text-sm font-black hover:bg-red-700">
        Preview Coming Soon
      </button>
    </div>
  );
}
