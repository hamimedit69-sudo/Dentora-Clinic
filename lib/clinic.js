// Server-side helpers: dates in the clinic's time zone, rate limiting.
import { CLOSED_WEEKDAYS, MAX_DAYS_AHEAD } from "./clinic-config";

export const TIMEZONE = process.env.CLINIC_TIMEZONE || "UTC";

function nowInClinic() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
}

export function isRealDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

function addDays(dateStr, n) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Returns an error message, or null if the date can be booked. */
export function checkBookableDate(date) {
  if (!isRealDate(date)) return "Choose a valid date.";
  const today = nowInClinic().date;
  if (date < today) return "That date has passed. Choose today or a later date.";
  if (date > addDays(today, MAX_DAYS_AHEAD)) return `Bookings open up to ${MAX_DAYS_AHEAD} days ahead.`;
  return null;
}

export function isClosedDay(date) {
  return CLOSED_WEEKDAYS.includes(new Date(`${date}T00:00:00Z`).getUTCDay());
}

export function isPastSlot(date, slot) {
  const now = nowInClinic();
  return date === now.date && slot <= now.time;
}

export function getIp(req) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0].trim() : req.headers.get("x-real-ip")) || "unknown";
}

// Simple in-memory limiter. Fine for one server; use Redis if you scale to several.
const buckets = new Map();
export function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
  }
  const b = buckets.get(key);
  if (!b || b.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}

export function fieldErrorsFrom(zodError) {
  const out = {};
  for (const issue of zodError.issues) {
    const key = issue.path[0];
    if (key !== undefined && !(key in out)) out[key] = issue.message;
  }
  return out;
}
