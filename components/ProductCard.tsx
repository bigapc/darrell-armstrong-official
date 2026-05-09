type ProductCardProps = {
  name: string;
  price: string;
  category: string;
  description: string;
};

export default function ProductCard({
  name,
  price,
  category,
  description,
}: ProductCardProps) {
  return (
    <div className="apc-card rounded-3xl p-6">
      <div className="mb-5 flex h-64 items-center justify-center rounded-2xl border border-zinc-800 bg-gradient-to-br from-red-950 via-zinc-950 to-black p-5 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
            {category}
          </p>
          <h3 className="mt-4 text-3xl font-black uppercase">{name}</h3>
        </div>
      </div>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-black">{name}</h3>
        <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-black text-black">
          {price}
        </span>
      </div>
      <p className="mt-3 text-zinc-400">{description}</p>
      <button className="mt-6 w-full rounded-full bg-red-700 px-5 py-3 text-sm font-black hover:bg-red-600">
        View Product
      </button>
    </div>
  );
}
