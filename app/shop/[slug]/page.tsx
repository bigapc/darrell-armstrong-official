import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/products";
import TrackedLink from "@/components/TrackedLink";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Darrell Armstrong Official",
    };
  }

  return {
    title: `${product.name} | Darrell Armstrong Official`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-black">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-red-900/40 bg-zinc-950">
              <div className="relative h-[620px] w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              {product.category}
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight md:text-7xl">
              {product.name}
            </h1>

            <p className="mt-6 inline-block rounded-full bg-yellow-400 px-5 py-2 text-2xl font-black text-black">
              {product.price}
            </p>

            <p className="mt-8 text-xl leading-9 text-zinc-300">
              {product.longDescription}
            </p>

            <div className="mt-8 rounded-3xl border border-red-900/40 bg-zinc-950 p-6">
              <h2 className="text-2xl font-black">Product Purpose</h2>
              <p className="mt-3 text-zinc-400">
                This product supports the Darrell Armstrong Official brand and
                connects apparel, accessories, and merchandise to the message
                behind the books and Armstrong Pack Company.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {["Books", "Apparel", "Accessories"].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-red-900/40 bg-zinc-950 p-5 text-center font-black"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <TrackedLink
                href="/contact"
                eventType="product_purchase_interest_click"
                itemName={product.name}
                metadata={{ category: product.category, price: product.price }}
                className="rounded-full bg-red-700 px-7 py-4 font-black hover:bg-red-600"
              >
                Ask About This Product
              </TrackedLink>

              <TrackedLink
                href="/shop"
                eventType="continue_shopping_click"
                itemName={product.name}
                metadata={{ source: "product_detail_page" }}
                className="rounded-full border border-white/20 px-7 py-4 font-black hover:border-yellow-400 hover:text-yellow-400"
              >
                Continue Shopping
              </TrackedLink>

              <TrackedLink
                href="/books"
                eventType="product_to_books_click"
                itemName={product.name}
                metadata={{ source: "product_detail_page" }}
                className="rounded-full border border-yellow-400 px-7 py-4 font-black text-yellow-400 hover:bg-yellow-400 hover:text-black"
              >
                Shop Books
              </TrackedLink>
            </div>

            <div className="mt-12 rounded-[2rem] border border-yellow-500/30 bg-yellow-500/10 p-8">
              <h2 className="text-3xl font-black">Bundle Opportunity</h2>
              <p className="mt-4 text-zinc-300">
                This product can later be connected to a book bundle, signed copy
                bundle, event package, or school/community promotional offer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
