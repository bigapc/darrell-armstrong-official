import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#08090e] px-5 py-16 text-white">
      <article className="mx-auto max-w-4xl">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-[#e06b79]">
          Darrell Armstrong Official · Powered by APC
        </p>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">Privacy Notice</h1>
        <p className="mt-5 text-sm leading-7 text-white/60">
          This notice explains the basic information this website may collect when visitors browse the site, use APC-AI, or join an update list.
        </p>

        <section className="mt-10 space-y-8">
          <div>
            <h2 className="text-xl font-black">Website and usage information</h2>
            <p className="mt-3 leading-7 text-white/70">
              The website may record page views, pages visited, referring website, browser, device category, campaign interactions, and a random browser session identifier. This information helps us understand how the website and its promotions are being used.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black">Approximate location analytics</h2>
            <p className="mt-3 leading-7 text-white/70">
              The website may use location information supplied by its hosting provider to estimate a visitor's country, state or region, city, and timezone from the network request. This is approximate IP-based geolocation, not GPS tracking, and may be inaccurate or unavailable when a visitor uses a VPN, proxy, privacy relay, or mobile carrier network. The website's private analytics table does not store the visitor's IP address. Authorized APC owner access is required to view the location analytics.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black">Messages and email updates</h2>
            <p className="mt-3 leading-7 text-white/70">
              If you submit a contact, Reader Club, speaking, school, or product-interest form, the information you provide may be used to respond to your request and send the updates you have agreed to receive. Marketing emails should include an unsubscribe option. Do not submit passwords, bank login information, or full payment-card numbers through this website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black">APC-AI Assistant</h2>
            <p className="mt-3 leading-7 text-white/70">
              Messages entered into APC-AI may be processed by the website's configured AI service when live AI is enabled. Do not enter sensitive personal, financial, or account credentials into the assistant. The assistant is informational and may make mistakes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black">External retailers and services</h2>
            <p className="mt-3 leading-7 text-white/70">
              Links to Amazon, Barnes & Noble, and other third-party websites are governed by those providers' own privacy notices and terms. We do not control their websites or data practices.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-black">Questions</h2>
            <p className="mt-3 leading-7 text-white/70">
              For a privacy question or request about information you submitted through this website, please use the <Link href="/contact" className="font-bold text-[#f08b97] underline">contact page</Link>.
            </p>
          </div>
        </section>

        <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-white/40">
          This is a website privacy notice draft, not legal advice. APC should review it with qualified counsel and update it to match the final hosting, analytics, email, and AI service configuration before public launch.
        </p>
      </article>
    </main>
  );
}
