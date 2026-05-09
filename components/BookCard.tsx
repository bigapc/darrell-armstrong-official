type BookCardProps = {
  title: string;
  status: string;
  category: string;
  description: string;
  amazonUrl?: string;
  barnesUrl?: string;
};

export default function BookCard({
  title,
  status,
  category,
  description,
  amazonUrl,
  barnesUrl,
}: BookCardProps) {
  const isExplicit = category.toLowerCase().includes("explicit");

  return (
    <div className="apc-card rounded-3xl p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-black uppercase tracking-wide">
          {status}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wide text-yellow-400">
          {category}
        </span>
      </div>
      <div className="mb-5 flex h-72 items-center justify-center rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-5 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-red-500">
            Darrell Armstrong
          </p>
          <h3 className="mt-4 text-3xl font-black uppercase leading-tight">
            {title}
          </h3>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
            {status}
          </p>
        </div>
      </div>
      <h3 className="text-2xl font-black">{title}</h3>
      {isExplicit && (
        <div className="mt-3 rounded-xl border border-yellow-500/40 bg-yellow-500/10 p-3 text-sm text-yellow-200">
          Explicit Content Notice: This title contains mature language and adult
          humor. Viewer discretion is advised.
        </div>
      )}
      <p className="mt-3 text-zinc-400">{description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={amazonUrl || "#"}
          className="rounded-full bg-red-700 px-5 py-3 text-sm font-black hover:bg-red-600"
        >
          Buy on Amazon
        </a>
        <a
          href={barnesUrl || "#"}
          className="rounded-full border border-white/20 px-5 py-3 text-sm font-black hover:border-yellow-400 hover:text-yellow-400"
        >
          Barnes & Noble
        </a>
      </div>
    </div>
  );
}
