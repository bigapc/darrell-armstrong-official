import Image from "next/image";
import TrackedLink from "@/components/TrackedLink";

type ProductCardProps = {
  slug?: string;
  name: string;
  price: string;
  category: string;
  description: string;
  image?: string;
};

export default function ProductCard({
  slug,
  name,
  price,
  category,
  description,
  image,
}: ProductCardProps) {
  const productHref = slug ? `/shop/${slug}` : "/shop";

  return (
    <div className="apc-card overflow-hidden rounded-3xl">
      <TrackedLink
        href={productHref}
        eventType="product_card_click"
        itemName={name}
        metadata={{ category, price }}
        className="block"
      >
        <div className="relative h-80 w-full bg-zinc-950">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center">
              <h3 className="text-3xl font-black uppercase">{name}</h3>
            </div>
          )}

          <div className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-black">
            {category}
          </div>
        </div>
      </TrackedLink>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-black">{name}</h3>
          <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-black text-black">
            {price}
          </span>
        </div>
        <p className="mt-3 text-zinc-400">{description}</p>
        <TrackedLink
          href={productHref}
          eventType="product_interest_click"
          itemName={name}
          metadata={{ category, price }}
          className="mt-6 block w-full rounded-full bg-red-700 px-5 py-3 text-center text-sm font-black hover:bg-red-600"
        >
          View Product
        </TrackedLink>
      </div>
    </div>
  );
}
