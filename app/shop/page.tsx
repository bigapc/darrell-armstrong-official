import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function ShopPage() {
  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
          APC Shop
        </p>
        <h1 className="mt-4 text-5xl font-black">Shop Apparel & Accessories</h1>
        <p className="mt-5 max-w-3xl text-lg text-zinc-400">
          Inspirational T-shirts, accessories, bundles, and purpose-driven
          products connected to the Darrell Armstrong Official brand.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>
    </div>
  );
}
