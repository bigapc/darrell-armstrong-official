"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/trackEvent";
import { activeAssistantCampaign } from "@/lib/apcCampaigns";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type AssistantResponse = {
  reply?: string;
  mode?: "live" | "preview";
};

const starterMessage =
  "Welcome to the APC-AI Assistant, powered by Armstrong Pack Company. I can help you discover Darrell Armstrong's books, trailers, apparel, Reader Club, and upcoming APC releases. What would you like to explore?";

const quickPrompts = [
  "What books are available?",
  "What books are coming soon?",
  "Tell me about the APCDaily Pay Card",
  "How do I join the Reader Club?",
];

export default function APCAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [featuredCampaign, setFeaturedCampaign] = useState(activeAssistantCampaign);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: starterMessage },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [mode, setMode] = useState<"live" | "preview">("preview");
  const [leadName, setLeadName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [leadStatus, setLeadStatus] = useState("");
  const [savingLead, setSavingLead] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/apc-campaigns", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return null;
        return response.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data?.campaigns)) {
          setFeaturedCampaign(data.campaigns[0]);
        }
      })
      .catch(() => {
        // Keep the bundled APCDaily Pay Card campaign as a safe preview fallback.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      void trackEvent({
        eventType: "apc_ai_open",
        itemName: "APC-AI Assistant",
      });
      void trackEvent({
        eventType: "apc_ad_impression",
        itemName: featuredCampaign?.name || "APCDaily Pay Card",
        url: featuredCampaign?.href || "/apcdaily-pay-card",
        metadata: { campaign_id: featuredCampaign?.id || "unknown" },
      });
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  async function sendMessage(value = input) {
    const text = value.trim();
    if (!text || sending) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: text },
    ].slice(-12);

    setMessages(nextMessages);
    setInput("");
    setSending(true);

    void trackEvent({
      eventType: "apc_ai_message",
      itemName: "APC-AI Assistant",
      metadata: { source: "visitor_chat" },
    });

    try {
      const response = await fetch("/api/apc-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = (await response.json()) as AssistantResponse;
      if (!response.ok || !data.reply) {
        throw new Error("The assistant could not respond.");
      }
      setMode(data.mode || "preview");
      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply || "Please try again." },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting right now. You can still explore the Books, Coming Soon, Shop, and Reader Club sections from the website navigation.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  async function handleLeadSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLeadStatus("");

    if (!consent) {
      setLeadStatus("Please confirm that APC may email you launch updates.");
      return;
    }

    if (!isSupabaseConfigured) {
      setLeadStatus(
        "The interest form is ready, but the website database has not been connected yet. Please check back soon."
      );
      return;
    }

    setSavingLead(true);
    const { error } = await supabase.from("newsletter_signups").insert({
      name: leadName.trim(),
      email,
      interest: "APCDaily Pay Card",
    });

    if (error) {
      setLeadStatus(
        error.code === "23505"
          ? "That email may already be on the APC update list. Thank you!"
          : "We could not save your request right now. Please try again later."
      );
    } else {
      await trackEvent({
        eventType: "apc_ad_lead",
        itemName: "APCDaily Pay Card",
        url: "/apcdaily-pay-card",
        metadata: { campaign_id: featuredCampaign?.id || "unknown" },
      });
      setLeadStatus("You're on the APCDaily Pay Card interest list. Watch for official updates.");
      setLeadName("");
      setEmail("");
      setConsent(false);
    }

    setSavingLead(false);
  }

  function trackCampaignClick() {
    void trackEvent({
      eventType: "apc_ad_click",
      itemName: featuredCampaign?.name || "APCDaily Pay Card",
      url: featuredCampaign?.href || "/apcdaily-pay-card",
      metadata: { campaign_id: featuredCampaign?.id || "unknown" },
    });
  }

  return (
    <div className="fixed bottom-5 right-5 z-[80]">
      {isOpen && (
        <section
          aria-label="APC-AI Assistant chat"
          className="mb-3 flex h-[min(760px,calc(100vh-110px))] w-[min(390px,calc(100vw-28px))] flex-col overflow-hidden rounded-[1.6rem] border border-[#B82032]/70 bg-[#090a10] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-[#B82032] px-4 py-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/apc-logo.jpg"
                alt="Official Armstrong Pack Company logo"
                className="h-10 w-auto object-contain"
                onError={(event) => { event.currentTarget.style.display = "none"; }}
              />
              <div>
                <p className="font-black text-white">APC-AI Assistant</p>
                <p className="text-[11px] text-white/80">Powered by APC</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close APC assistant"
              className="rounded-full px-3 py-2 text-xl leading-none text-white hover:bg-black/15"
            >
              ×
            </button>
          </header>

          <div className="border-b border-[#B82032]/30 bg-[#141827] p-3">
            {featuredCampaign && (
              <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#B82032] to-[#7e1525] p-3 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/50 px-2 py-1 text-[9px] font-black uppercase tracking-wider">
                    Featured APC promotion
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {featuredCampaign.label}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-black">
                  {featuredCampaign.headline}
                </h3>
                <p className="mt-1 text-xs leading-5 text-white/90">
                  {featuredCampaign.description}
                </p>
                <Link
                  href={featuredCampaign.href}
                  onClick={trackCampaignClick}
                  className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-xs font-black text-[#182044] hover:bg-white/90"
                >
                  {featuredCampaign.ctaLabel}
                </Link>
                <p className="mt-2 text-[9px] leading-4 text-white/75">
                  {featuredCampaign.disclosure}
                </p>
              </div>
            )}
            {featuredCampaign?.name === "APCDaily Pay Card" && (
            <form onSubmit={handleLeadSubmit} className="mt-3 rounded-2xl border border-white/10 bg-black/35 p-3">
              <label htmlFor="apc-paycard-email" className="block text-xs font-bold text-white">
                Get APCDaily Pay Card announcements
              </label>
              <div className="mt-2 grid gap-2">
                <input
                  id="apc-paycard-name"
                  type="text"
                  required
                  maxLength={100}
                  value={leadName}
                  onChange={(event) => setLeadName(event.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-white"
                />
                <div className="flex gap-2">
                  <input
                    id="apc-paycard-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black px-3 py-2 text-xs text-white outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    disabled={savingLead}
                    className="rounded-xl bg-white px-3 py-2 text-xs font-black text-[#182044] disabled:opacity-60"
                  >
                    {savingLead ? "Saving..." : "Notify me"}
                  </button>
                </div>
              </div>
              <label className="mt-2 flex items-start gap-2 text-[10px] leading-4 text-white/75">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5"
                />
                I agree to receive APC product and launch updates by email. I can unsubscribe at any time.
              </label>
              {leadStatus && (
                <p aria-live="polite" className="mt-2 text-[10px] font-semibold text-white">
                  {leadStatus}
                </p>
              )}
            </form>
            )}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
            <div className="text-center text-[10px] text-white/45">
              {mode === "live"
                ? "AI responses enabled"
                : "Guided preview mode · AI API key not connected"}
            </div>
            {messages.map((message, index) => (
              <div
                key={index}
                className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    message.role === "user"
                      ? "max-w-[88%] rounded-2xl rounded-br-sm bg-[#B82032] px-3 py-2.5 text-sm leading-6 text-white"
                      : "max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-[#171b2a] px-3 py-2.5 text-sm leading-6 text-white/90"
                  }
                >
                  {message.content}
                </div>
              </div>
            ))}
            {sending && (
              <div className="text-xs text-white/55">APC-AI is thinking…</div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-2 border-t border-white/10 px-3 py-3">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-full border border-[#B82032]/60 px-3 py-2 text-[10px] font-semibold text-white/80 hover:bg-[#B82032]/20"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
            className="flex gap-2 border-t border-white/10 bg-black p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask APC-AI a question..."
              maxLength={800}
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#151824] px-4 py-3 text-sm text-white outline-none focus:border-[#B82032]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="rounded-full bg-[#B82032] px-4 py-3 text-sm font-black text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
          <div className="bg-black px-3 pb-2 text-center text-[9px] text-white/40">
            APC-AI can make mistakes. Confirm product and purchase details before acting.
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close APC-AI Assistant" : "Open APC-AI Assistant"}
        className="flex items-center gap-3 rounded-full border-2 border-white/80 bg-[#B82032] px-5 py-3 text-sm font-black text-white shadow-[0_10px_35px_rgba(184,32,50,0.4)] transition hover:-translate-y-0.5 hover:bg-[#991b2b]"
      >
        <img
          src="/images/apc-logo.jpg"
          alt=""
          aria-hidden="true"
          className="h-8 w-auto bg-white object-contain"
          onError={(event) => { event.currentTarget.style.display = "none"; }}
        />
        {isOpen ? "Close Assistant" : "APC-AI Assistant"}
      </button>
    </div>
  );
}
