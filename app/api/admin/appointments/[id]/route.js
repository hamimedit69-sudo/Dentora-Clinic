import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";

const STATUSES = ["pending", "confirmed", "cancelled"];

function parseId(raw) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PATCH(req, { params }) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = parseId((await params).id);
  const { status } = await req.json().catch(() => ({}));
  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  try {
    const updated = await prisma.appointment.update({ where: { id }, data: { status } });
    return NextResponse.json(updated);
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Not found." }, { status: 404 });
    throw err;
  }
}

export async function DELETE(req, { params }) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = parseId((await params).id);
  if (!id) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  try {
    await prisma.appointment.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err?.code === "P2025") return NextResponse.json({ error: "Not found." }, { status: 404 });
    throw err;
  }
}
