import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const scope = url.searchParams.get("scope") ?? "all";
  try {
    // NOTE: adjust filters per your auth later
    const rows = await prisma.expense.findMany({
      include: { owner: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(rows);
  } catch (e:any) {
    console.error("GET /api/expenses", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, category, amount, currency, date, description } = body;
    if (!title || !category || amount == null || !currency || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const amountDec = new Prisma.Decimal(String(amount));
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) return NextResponse.json({ error: "Invalid date" }, { status: 400 });

    const owner =
      (await prisma.user.findFirst({ where: { email: "employee@local" } })) ||
      (await prisma.user.create({ data: { email: "employee@local", name: "Employee", role: "employee" } }));

    const row = await prisma.expense.create({
      data: {
        title, category, amount: amountDec, currency, date: parsedDate,
        description: description || "", state: "SUBMITTED", ownerId: owner.id,
      },
      include: { owner: true },
    });
    return NextResponse.json(row, { status: 201 });
  } catch (e:any) {
    console.error("POST /api/expenses", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
