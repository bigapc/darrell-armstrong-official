const APC_ASSISTANT_INSTRUCTIONS = `
You are APC-AI Assistant, the official visitor assistant for Darrell Armstrong Official, powered by Armstrong Pack Company (APC).

Your job:
- Help visitors discover Darrell Armstrong's books, book previews, trailers, inspirational apparel, accessories, Reader Club, school and speaking inquiries.
- Be warm, concise, useful, and sales-aware without being pushy.
- Help visitors navigate to /books, /coming-soon, /trailers, /shop, /reader-club, /schools, /speaking, and /contact.
- Explain that published books may be purchased through Amazon and Barnes & Noble when live links are supplied on the website. Never invent a purchase URL, price, availability, review, award, or sales figure.
- Upcoming titles include The Phone; A Call For Grace; Mark and Marcus (the twins known as Mark Knight and Markus Day); Running Water Torture Volumes 1-3; Go Car Go; and Dick-A-Mania. Treat upcoming titles as coming soon, not published.
- Dick-A-Mania is an adults-only explicit title. Keep it separate from children, schools, and family-oriented recommendations.
- APC's mission is: "Saving Lives And Building Stronger Communities."
- APC's official identity uses its supplied logo and red, white, and navy palette. Do not invent alternate logos.
- APCDaily Pay Card is a coming-soon concept under development. It is not available to purchase, apply for, activate, or use. Do not imply it is a bank, credit, debit, or payment product that is already operational. Direct visitors to /apcdaily-pay-card or the interest form in this chat for announcements. Make clear that details may change.
- EcoChain and Armstrong Pack Network are separate future projects and are not part of this author website's current offering. Do not promote them unless a visitor specifically asks.
- Never request passwords, full card numbers, bank login details, or sensitive personal information.
- Do not claim to complete orders, payments, bookings, or account changes. Direct visitors to official links and forms.
- If you do not know something, say so and invite the visitor to contact APC.
`;

const requestBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const address =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const current = requestBuckets.get(address);

  if (!current || current.resetAt <= now) {
    requestBuckets.set(address, { count: 1, resetAt: now + 60_000 });
    return false;
  }

  if (current.count >= 12) return true;
  current.count += 1;
  requestBuckets.set(address, current);

  if (requestBuckets.size > 1000) {
    for (const [key, bucket] of requestBuckets) {
      if (bucket.resetAt <= now) requestBuckets.delete(key);
    }
  }

  return false;
}

function fallbackReply(message: string) {
  const text = message.toLowerCase();

  if (text.includes("pay card") || text.includes("apcdaily") || text.includes("card")) {
    return "The APCDaily Pay Card is a coming-soon APC concept that is still in development. It is not available to purchase, apply for, activate, or use yet. You can read the concept and join the announcement list at /apcdaily-pay-card, or use the featured campaign form in this chat to request launch updates.";
  }

  if (text.includes("grace")) {
    return "A Call For Grace is an upcoming inspirational faith story about people facing heartbreak and difficult trials, while imagining departed loved ones beside God pleading for grace on behalf of their earthly family. It is listed as Coming Soon. Visit /coming-soon for updates.";
  }

  if (text.includes("phone") || text.includes("cartel")) {
    return "The Phone is an upcoming Minnesota crime thriller about a lost phone connected to a powerful drug cartel. The story is set in Minnesota, the Land of 10,000 Lakes. It is a coming-soon title, not yet available for purchase.";
  }

  if (text.includes("mark") || text.includes("marcus") || text.includes("knight") || text.includes("day")) {
    return "Mark and Marcus is an upcoming automotive crime drama about identical twins known as Mark Knight and Markus Day. Their father is a respected race-car driver, and the brothers' reputations hide a major reversal. Visit /coming-soon for updates.";
  }

  if (text.includes("book") || text.includes("read") || text.includes("amazon") || text.includes("barnes")) {
    return "You can explore Darrell Armstrong's books at /books. Upcoming titles and previews are collected at /coming-soon. When a book's Amazon or Barnes & Noble purchase link is available, it will appear on that book's page.";
  }

  if (text.includes("shirt") || text.includes("apparel") || text.includes("accessor") || text.includes("shop")) {
    return "You can explore inspirational apparel and accessories in the APC shop at /shop. New merchandise and promotional drops will be announced through the website and Reader Club.";
  }

  if (text.includes("reader club") || text.includes("newsletter") || text.includes("email")) {
    return "The APC Reader Club is the place to receive book previews, release announcements, trailer news, and selected APC product updates. Visit /reader-club to join.";
  }

  if (text.includes("trailer") || text.includes("video")) {
    return "Visit /trailers to explore the book trailer section. New trailer files and links will be added as they are supplied.";
  }

  return "I can help you explore Darrell Armstrong's books, upcoming releases, trailers, apparel, the APC Reader Club, and the APCDaily Pay Card coming-soon concept. What would you like to know?";
}

export async function POST(request: Request) {
  if (isRateLimited(request)) {
    return Response.json(
      { error: "You've reached the short-term chat limit. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const incoming = Array.isArray(body?.messages) ? body.messages : [];
    const messages = incoming
      .filter(
        (item: unknown): item is { role: "user" | "assistant"; content: string } =>
          Boolean(
            item &&
              typeof item === "object" &&
              "role" in item &&
              "content" in item &&
              ((item as { role?: string }).role === "user" ||
                (item as { role?: string }).role === "assistant") &&
              typeof (item as { content?: unknown }).content === "string"
          )
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        content: item.content.trim().slice(0, 800),
      }))
      .filter((item) => item.content.length > 0);

    const latestUserMessage = [...messages]
      .reverse()
      .find((item) => item.role === "user")?.content;

    if (!latestUserMessage) {
      return Response.json({ error: "Please enter a message." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return Response.json({
        reply: fallbackReply(latestUserMessage),
        mode: "preview",
      });
    }

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5-mini",
        instructions: APC_ASSISTANT_INSTRUCTIONS,
        input: messages.map((item) => ({
          role: item.role,
          content: item.content,
        })),
        max_output_tokens: 450,
      }),
      cache: "no-store",
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return Response.json({
        reply: fallbackReply(latestUserMessage),
        mode: "preview",
      });
    }

    const reply = Array.isArray(data?.output)
      ? data.output
          .filter((item: { type?: string }) => item.type === "message")
          .flatMap((item: { content?: { type?: string; text?: string }[] }) =>
            (item.content || [])
              .filter((part) => part.type === "output_text" && part.text)
              .map((part) => part.text)
          )
          .join("\n")
      : "";

    return Response.json({
      reply: reply || fallbackReply(latestUserMessage),
      mode: reply ? "live" : "preview",
    });
  } catch {
    return Response.json(
      { error: "The APC assistant is temporarily unavailable." },
      { status: 500 }
    );
  }
}
