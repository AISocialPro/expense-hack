import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.policy.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(rows);
}
export async function POST(req: Request) {
  const d = await req.json();
  const row = await prisma.policy.create({
    data: {
      category: d.category,
      amountCap: d.amountCap ?? null,
      maxClaimsPerMonth: d.maxClaimsPerMonth ?? null,
      vendorWhitelist: d.vendorWhitelist ?? null,
      receiptRequired: !!d.receiptRequired,
      weekendFlag: !!d.weekendFlag,
      active: !!d.active,
    },
  });
  return NextResponse.json(row, { status: 201 });
}
