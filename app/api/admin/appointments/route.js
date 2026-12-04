import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin-auth";

export async function GET(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await prisma.appointment.findMany({
    orderBy: [{ date: "asc" }, { slot: "asc" }],
    take: 1000,
  });
  return NextResponse.json(rows, { headers: { "Cache-Control": "no-store" } });
}
