"use client";

import { useState } from "react";

const SERVICES = [
  "Dental Checkup",
  "Teeth Cleaning",
  "Tooth Filling",
  "Gum Treatment",
  "Retainers",
  "Something else",
];

const field =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 sm:text-sm placeholder:text-slate-400 focus:border-[#2D7BFF] focus:outline-none focus:ring-2 focus:ring-[#2D7BFF]/25";

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      // TODO: send `data` to your backend, e.g.
      // const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      // if (!res.ok) throw new Error("Request failed");
      console.log("Contact form:", data);
      await new Promise((r) => setTimeout(r, 600));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-slate-900">
          Full name
          <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-900">
          Phone
          <input name="phone" type="tel" autoComplete="tel" placeholder="+880 1XXX XXXXXX" className={field} />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium text-slate-900">
        Email
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-900">
        What do you need?
        <select name="service" defaultValue={SERVICES[0]} className={field}>
          {SERVICES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-900">
        Message
        <textarea name="message" rows={5} required placeholder="Tell us how we can help" className={`${field} resize-y`} />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[48px] items-center justify-center gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2D7BFF] text-white transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none">
            <ArrowIcon />
          </span>
        </button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" && <span className="text-emerald-700">Thanks, we received your message and will reply soon.</span>}
          {status === "error" && <span className="text-red-600">Something went wrong. Please try again or call us.</span>}
        </p>
      </div>
    </form>
  );
}