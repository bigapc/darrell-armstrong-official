export const books = [
  {
    slug: "changing-perception",
    title: "Changing Perception",
    status: "Available Now",
    category: "Inspirational / Personal Growth",
    audience: "Young adults, readers, schools, families, and community programs",
    description:
      "A powerful book created to inspire growth, self-awareness, conversation, and a new way of seeing life.",
    longDescription:
      "Changing Perception is built to help readers think deeper about life, choices, growth, and personal development. This book can be used by individuals, families, schools, youth programs, and community organizations as a conversation starter and reflection tool.",
    coverImage: "/images/books/changing-perception.jpg",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote:
      "Growth begins when you change the way you see yourself and the world around you.",
  },
  {
    slug: "running-water-torture-vol-1",
    title: "Running Water Torture, Vol. 1",
    status: "Coming Soon",
    category: "Suspense / Thriller",
    audience: "Suspense readers, thriller fans, and mature fiction audiences",
    description:
      "A tense and mysterious upcoming story built around pressure, patience, survival, and psychological suspense.",
    longDescription:
      "Running Water Torture, Vol. 1 introduces a suspense-driven world where pressure builds drop by drop. This coming-soon title is designed for readers who enjoy mystery, tension, psychological conflict, and dark atmospheric storytelling.",
    coverImage: "/images/books/running-water-torture-vol-1.png",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote:
      "Some pressure does not break you all at once. It breaks you one drop at a time.",
  },
  {
    slug: "running-water-torture-vol-2",
    title: "Running Water Torture, Vol. 2",
    status: "Coming Soon",
    category: "Suspense / Thriller",
    audience: "Suspense readers, thriller fans, and mature fiction audiences",
    description:
      "The second volume continues the chilling tension and deepens the world of the Running Water Torture series.",
    longDescription:
      "Running Water Torture, Vol. 2 continues the suspense and expands the mystery. The second volume raises the stakes and gives readers another chapter in a tense psychological series.",
    coverImage: "/images/books/running-water-torture-vol-2.png",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote:
      "The second drop always feels heavier when you know what the first one did.",
  },
  {
    slug: "running-water-torture-vol-3",
    title: "Running Water Torture, Vol. 3",
    status: "Coming Soon",
    category: "Suspense / Thriller",
    audience: "Suspense readers, thriller fans, and mature fiction audiences",
    description:
      "The third volume brings the series into a darker, stronger, and more intense chapter.",
    longDescription:
      "Running Water Torture, Vol. 3 is the next evolution of the series, designed to push the story into a more intense and dramatic direction while keeping the mystery and water-driven tension at the center.",
    coverImage: "/images/books/running-water-torture-vol-3.png",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote:
      "By the third volume, the water is no longer background noise. It is the warning.",
  },
  {
    slug: "go-car-go",
    title: "Go Car Go",
    status: "Coming Soon",
    category: "Children / Family",
    audience: "Children, families, early readers, classrooms, and story time",
    description:
      "A fun, energetic, family-friendly upcoming book with movement, excitement, and positive adventure.",
    longDescription:
      "Go Car Go is a bright, energetic, family-friendly book concept designed for children, families, classrooms, and early readers. The story can support movement, fun, imagination, and positive reading time.",
    coverImage: "/images/books/go-car-go.png",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote:
      "Start your engine, follow the road, and get ready for an adventure.",
  },
  {
    slug: "dick-a-mania",
    title: "Dick-A-Mania",
    status: "Coming Soon",
    category: "Adult Comedy / Explicit",
    audience: "Adults only, mature comedy readers, 18+ audiences",
    description:
      "An adult comedy title with mature humor. Big Dick Energy. Viewer discretion advised.",
    longDescription:
      "Dick-A-Mania is an adult comedy title intended for mature audiences only. This title should remain separate from youth, school, family, and educational book sections.",
    coverImage: "/images/books/dick-a-mania.png",
    amazonUrl: "#",
    barnesUrl: "#",
    trailerUrl: "/trailers",
    featuredQuote: "Big Dick Energy.",
  },
];

export function getBookBySlug(slug: string) {
  return books.find((book) => book.slug === slug);
}
