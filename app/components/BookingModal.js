"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SERVICES, MAX_DAYS_AHEAD } from "@/lib/clinic-config";

/**
 * Booking dialog. Render <BookingModal /> once on the page.
 * Any link or button with a data-book attribute opens it:
 *   <a href="#contact" data-book>Book</a>             -> opens with the first service
 *   <a href="#contact" data-book="Teeth Cleaning">    -> opens with that service chosen
 */

const EMPTY = { name: "", phone: "", email: "", service: SERVICES[0], date: "", slot: "", notes: "", website: "" };

const input =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2BA7C4] focus:outline-none focus:ring-2 focus:ring-[#2BA7C4]/30";
const labelCls = "block text-xs font-medium text-slate-700";
const errCls = "mt-1 text-xs text-red-600";

const isoLocal = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const prettyDate = (s) =>
  new Date(`${s}T00:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

const prettyTime = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [done, setDone] = useState(null);
  const [avail, setAvail] = useState({ loading: false, closed: false, slots: [], error: "" });
  const [refreshKey, setRefreshKey] = useState(0);
  const lastFocus = useRef(null);
  const nameRef = useRef(null);

  const openWith = useCallback((service) => {
    lastFocus.current = document.activeElement;
    setForm({ ...EMPTY, service: SERVICES.includes(service) ? service : SERVICES[0] });
    setErrors({});
    setFormError("");
    setStatus("idle");
    setDone(null);
    setAvail({ loading: false, closed: false, slots: [], error: "" });
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // Any element with data-book opens the dialog.
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.("[data-book]");
      if (!el) return;
      e.preventDefault();
      openWith(el.getAttribute("data-book"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openWith]);

  // Escape closes, page behind stops scrolling, focus moves into the dialog.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  // Load free time slots whenever the date changes.
  useEffect(() => {
    if (!open || !form.date) return;
    const ctrl = new AbortController();
    setAvail({ loading: true, closed: false, slots: [], error: "" });
    fetch(`/api/appointments?date=${form.date}`, { signal: ctrl.signal })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Could not load times.");
        setAvail({ loading: false, closed: !!data.closed, slots: data.slots || [], error: "" });
        setForm((f) =>
          f.slot && !(data.slots || []).some((s) => s.slot === f.slot && s.available) ? { ...f, slot: "" } : f
        );
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setAvail({ loading: false, closed: false, slots: [], error: err.message || "Could not load times." });
        }
      });
    return () => ctrl.abort();
  }, [open, form.date, refreshKey]);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value, ...(key === "date" ? { slot: "" } : null) }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    setFormError("");

    const local = {};
    if (form.name.trim().length < 2) local.name = "Enter your full name.";
    if (!/^\+?[\d\s\-()]{7,20}$/.test(form.phone.trim())) local.phone = "Enter a valid phone number.";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) local.email = "Enter a valid email address.";
    if (!form.date) local.date = "Choose a date.";
    else if (!form.slot) local.slot = "Pick a time.";
    if (Object.keys(local).length) {
      setErrors(local);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setDone({ ...form });
        setStatus("done");
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setFormError(data.error || "Could not send your request. Please try again.");
      if (res.status === 409) {
        setForm((f) => ({ ...f, slot: "" }));
        setRefreshKey((k) => k + 1);
      }
    } catch {
      setFormError("Could not reach the server. Check your connection and try again.");
    }
    setStatus("idle");
  }

  if (!open) return null;

  const today = new Date();
  const max = new Date();
  max.setDate(max.getDate() + MAX_DAYS_AHEAD);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-900/55 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-title" className="text-xl font-medium tracking-tight text-slate-900">
              {status === "done" ? "Request received" : "Book an appointment"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {status === "done"
                ? "We will call you to confirm your visit."
                : "Choose a time and we will call you to confirm."}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {status === "done" && done ? (
          <div className="mt-6">
            <dl className="divide-y divide-slate-200 rounded-2xl border border-slate-200 text-sm">
              {[
                ["Treatment", done.service],
                ["Date", prettyDate(done.date)],
                ["Time", prettyTime(done.slot)],
                ["Phone", done.phone],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="text-right font-medium text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={close}
              className="mt-6 w-full rounded-full bg-[#2BA7C4] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2398b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className={labelCls}>Full name</label>
                <input id="bk-name" ref={nameRef} className={input} value={form.name} onChange={set("name")} autoComplete="name" maxLength={80} />
                {errors.name && <p className={errCls}>{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="bk-phone" className={labelCls}>Phone</label>
                <input id="bk-phone" type="tel" inputMode="tel" className={input} value={form.phone} onChange={set("phone")} autoComplete="tel" maxLength={20} />
                {errors.phone && <p className={errCls}>{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="bk-email" className={labelCls}>Email (optional)</label>
              <input id="bk-email" type="email" inputMode="email" className={input} value={form.email} onChange={set("email")} autoComplete="email" maxLength={120} />
              {errors.email && <p className={errCls}>{errors.email}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-service" className={labelCls}>Treatment</label>
                <select id="bk-service" className={input} value={form.service} onChange={set("service")}>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.service && <p className={errCls}>{errors.service}</p>}
              </div>
              <div>
                <label htmlFor="bk-date" className={labelCls}>Date</label>
                <input id="bk-date" type="date" className={input} value={form.date} onChange={set("date")} min={isoLocal(today)} max={isoLocal(max)} />
                {errors.date && <p className={errCls}>{errors.date}</p>}
              </div>
            </div>

            <fieldset>
              <legend className={labelCls}>Time</legend>
              <div className="mt-1.5" aria-live="polite">
                {!form.date && <p className="text-xs text-slate-500">Choose a date to see open times.</p>}
                {form.date && avail.loading && <p className="text-xs text-slate-500">Checking open times…</p>}
                {form.date && avail.error && <p className={errCls}>{avail.error}</p>}
                {form.date && avail.closed && (
                  <p className="text-xs text-slate-600">The clinic is closed on this day. Choose another date.</p>
                )}
                {avail.slots.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {avail.slots.map(({ slot, available }) => {
                      const selected = form.slot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={!available}
                          aria-pressed={selected}
                          onClick={() => {
                            setForm((f) => ({ ...f, slot }));
                            setErrors((er) => ({ ...er, slot: undefined }));
                          }}
                          className={`rounded-full px-2 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4] ${
                            selected
                              ? "bg-[#2BA7C4] text-white"
                              : available
                                ? "border border-slate-300 bg-white text-slate-700 hover:border-[#2BA7C4]"
                                : "cursor-not-allowed bg-slate-100 text-slate-400 line-through"
                          }`}
                        >
                          {prettyTime(slot)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              {errors.slot && <p className={errCls}>{errors.slot}</p>}
            </fieldset>

            <div>
              <label htmlFor="bk-notes" className={labelCls}>Anything we should know? (optional)</label>
              <textarea id="bk-notes" rows={2} className={input} value={form.notes} onChange={set("notes")} maxLength={500} />
              {errors.notes && <p className={errCls}>{errors.notes}</p>}
            </div>

            {/* Honeypot: hidden from people, bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
              </label>
            </div>

            {formError && (
              <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-full bg-[#2BA7C4] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2398b3] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BA7C4]"
            >
              {status === "sending" ? "Sending…" : "Request appointment"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
