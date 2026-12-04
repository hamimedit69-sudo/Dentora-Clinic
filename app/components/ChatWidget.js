"use client";

import { useEffect, useRef, useState } from "react";

const SUGGESTIONS = [
  "What are your opening hours?",
  "What services do you offer?",
  "How do I book an appointment?",
];

const GREETING = {
  role: "assistant",
  content:
    "Hi, I'm Dentora's virtual assistant. I can help with our services, hours and booking. I can't give medical advice, so for anything about your own teeth please book a visit.",
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D7BFF]";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Do not send the greeting; the API expects the first message from the user.
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.reply || data.error || "Something went wrong. Please call us." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "I can't connect right now. Please call us or use the Contact page." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <section
          aria-label="Chat with Dentora"
          className="mb-3 flex h-[min(34rem,calc(100svh-6.5rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between bg-gradient-to-br from-slate-500 to-slate-800 px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">Dentora Assistant</p>
              <p className="text-xs text-white/80">Ask about services, hours and booking</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className={`grid h-8 w-8 place-items-center rounded-full bg-white/15 hover:bg-white/25 ${focus}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#eef2f6] px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "bg-slate-900 text-white" : "bg-white text-slate-800"
                    }`}
                >
                  {m.content}
                </p>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <p className="rounded-2xl bg-white px-4 py-2.5 text-sm text-slate-500">Typing...</p>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className={`rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 ${focus}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Type your question"
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-full border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2D7BFF] focus:outline-none focus:ring-2 focus:ring-[#2D7BFF]/25"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2D7BFF] text-white transition-opacity disabled:opacity-50 ${focus}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </section>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Open chat"}
          className={`grid h-8 w-8 place-items-center rounded-full bg-[#2D7BFF] text-white shadow-md shadow-[#2D7BFF]/30 transition-transform hover:scale-105 sm:h-9 sm:w-9 motion-reduce:transition-none ${focus}`}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 3C4.8 3 3 4.8 3 7.2c0 1.6.6 2.7 1.1 4.2.6 1.7.6 4.1 1.2 6.1.3 1.1 1 1.5 1.6 1.5 1.2 0 1.4-1.6 1.7-3 .2-1 .6-1.6 1.4-1.6s1.2.6 1.4 1.6c.3 1.4.5 3 1.7 3 .6 0 1.3-.4 1.6-1.5.6-2 .6-4.4 1.2-6.1.5-1.5 1.1-2.6 1.1-4.2C21 4.8 19.2 3 17 3c-1.7 0-2.6.9-5 .9S8.7 3 7 3Z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}