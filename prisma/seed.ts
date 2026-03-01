import { PrismaClient } from "@prisma/client";
const p = new PrismaClient();

async function main() {
  await p.user.createMany({
    data: [
      { email: "admin@local", name: "Admin", role: "admin" },
      { email: "manager@local", name: "Manager", role: "manager" },
      { email: "employee@local", name: "Employee", role: "employee" },
    ],
    skipDuplicates: true,
  });
  console.log("Seeded users!");
}
main().finally(() => p.$disconnect());
