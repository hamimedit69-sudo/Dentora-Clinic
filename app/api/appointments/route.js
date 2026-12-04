import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { SERVICES, SLOTS } from "@/lib/clinic-config";
import {
  checkBookableDate,
  isClosedDay,
  isPastSlot,
  getIp,
  rateLimit,
  fieldErrorsFrom,
} from "@/lib/clinic";

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s\-()]{7,20}$/, "Enter a valid phone number."),
  email: z.string().trim().max(120).email("Enter a valid email address.").or(z.literal("")).optional(),
  service: z.enum(SERVICES, { message: "Choose a service." }),
  date: z.string().min(1, "Choose a date."),
  slot: z.enum(SLOTS, { message: "Pick a time." }),
  notes: z.string().trim().max(500, "Notes are limited to 500 characters.").optional(),
});

const json = (body, status = 200) => NextResponse.json(body, { status });

// GET /api/appointments?date=YYYY-MM-DD -> which time slots are free that day
export async function GET(req) {
  const date = new URL(req.url).searchParams.get("date") || "";

  const dateError = checkBookableDate(date);
  if (dateError) return json({ error: dateError }, 400);

  if (isClosedDay(date)) return json({ date, closed: true, slots: [] });

  const taken = await prisma.appointment.findMany({
    where: { date, status: { not: "cancelled" } },
    select: { slot: true },
  });
  const takenSet = new Set(taken.map((t) => t.slot));

  return json({
    date,
    closed: false,
    slots: SLOTS.map((slot) => ({
      slot,
      available: !takenSet.has(slot) && !isPastSlot(date, slot),
    })),
  });
}

// POST /api/appointments -> create a booking request
export async function POST(req) {
  if (!rateLimit(`book:${getIp(req)}`, 5, 10 * 60 * 1000)) {
    return json({ error: "Too many requests. Please wait a few minutes and try again." }, 429);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend it worked.
  if (body && typeof body.website === "string" && body.website.length > 0) {
    return json({ ok: true }, 201);
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: "Check the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error) }, 400);
  }
  const data = parsed.data;

  const dateError = checkBookableDate(data.date);
  if (dateError) return json({ error: dateError, fieldErrors: { date: dateError } }, 400);
  if (isClosedDay(data.date)) {
    const msg = "The clinic is closed on this day. Choose another date.";
    return json({ error: msg, fieldErrors: { date: msg } }, 400);
  }
  if (isPastSlot(data.date, data.slot)) {
    const msg = "That time has already passed. Pick a later time.";
    return json({ error: msg, fieldErrors: { slot: msg } }, 400);
  }

  const slotTaken = {
    error: "Someone just booked that time. Pick another slot.",
    fieldErrors: { slot: "That time is no longer available." },
  };

  try {
    const created = await prisma.$transaction(
      async (tx) => {
        const clash = await tx.appointment.findFirst({
          where: { date: data.date, slot: data.slot, status: { not: "cancelled" } },
          select: { id: true },
        });
        if (clash) return null;
        return tx.appointment.create({
          data: {
            name: data.name,
            phone: data.phone,
            email: data.email || null,
            service: data.service,
            date: data.date,
            slot: data.slot,
            notes: data.notes || null,
          },
          select: { id: true, date: true, slot: true, service: true },
        });
      },
      { isolationLevel: "Serializable" }
    );

    if (!created) return json(slotTaken, 409);
    return json({ ok: true, appointment: created }, 201);
  } catch (err) {
    // Two people grabbed the same slot at the same instant.
    if (err?.code === "P2034") return json(slotTaken, 409);
    console.error("Create appointment failed:", err);
    return json({ error: "Something went wrong on our side. Please try again." }, 500);
  }
}
