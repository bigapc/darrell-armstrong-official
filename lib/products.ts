export const products = [
  {
    slug: "changing-perception-shirt",
    name: "Changing Perception Inspirational T-Shirt",
    price: "$29.99",
    category: "Apparel",
    image: "/images/products/changing-perception-shirt.png",
    description:
      "A bold statement shirt designed to carry the message of growth, confidence, and purpose.",
    longDescription:
      "This inspirational T-shirt is designed for readers and supporters who connect with the Changing Perception message. It works as a personal statement, event item, book signing product, or brand merchandise piece.",
  },
  {
    slug: "apc-mission-shirt",
    name: "APC Mission T-Shirt",
    price: "$29.99",
    category: "Apparel",
    image: "/images/products/apc-mission-shirt.png",
    description:
      "Represent Armstrong Pack Company with a premium mission-driven design.",
    longDescription:
      "The APC Mission T-Shirt represents the energy, purpose, and community-focused message behind Armstrong Pack Company. This product connects the brand mission to wearable inspiration.",
  },
  {
    slug: "reader-inspiration-bundle",
    name: "Reader Inspiration Bundle",
    price: "$49.99",
    category: "Bundle",
    image: "/images/products/reader-bundle.png",
    description:
      "A book-inspired bundle designed for readers, supporters, and members of the APC movement.",
    longDescription:
      "The Reader Inspiration Bundle is designed to combine books, apparel, accessories, and motivational products into one stronger offer for supporters, readers, and gift buyers.",
  },
  {
    slug: "apc-accessories-pack",
    name: "APC Accessories Pack",
    price: "$24.99",
    category: "Accessories",
    image: "/images/products/accessories-pack.png",
    description:
      "Accessories that match the message: inspiration, purpose, and community impact.",
    longDescription:
      "The APC Accessories Pack is made for supporters who want smaller brand items connected to the Darrell Armstrong Official and Armstrong Pack Company mission.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
