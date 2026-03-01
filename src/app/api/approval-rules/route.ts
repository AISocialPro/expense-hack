import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.approvalRule.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(rows);
}
export async function POST(req: Request) {
  const data = await req.json();
  const row = await prisma.approvalRule.create({
    data: {
      name: data.name,
      mode: data.mode,
      percentRequired: data.percentRequired ?? null,
      threshold: data.threshold ?? null,
      specificApprover: data.specificApprover ?? null,
      active: data.active ?? true,
      // optional: category field if you add to model
      category: data.category ?? null,
    },
  });
  return NextResponse.json(row, { status: 201 });
}
