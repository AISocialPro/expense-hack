/*
  Warnings:

  - You are about to drop the column `amountInBase` on the `Expense` table. All the data in the column will be lost.
  - You are about to drop the column `receiptUrl` on the `Expense` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Expense` table. All the data in the column will be lost.
  - You are about to drop the `Approval` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "RuleMode" AS ENUM ('PERCENT', 'SPECIFIC', 'HYBRID');

-- DropForeignKey
ALTER TABLE "public"."Approval" DROP CONSTRAINT "Approval_expenseId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Approval" DROP CONSTRAINT "Approval_userId_fkey";

-- AlterTable
ALTER TABLE "Expense" DROP COLUMN "amountInBase",
DROP COLUMN "receiptUrl",
DROP COLUMN "updatedAt",
ADD COLUMN     "approvedAt" TIMESTAMP(3),
ADD COLUMN     "policyBreached" BOOLEAN DEFAULT false,
ALTER COLUMN "date" DROP DEFAULT,
ALTER COLUMN "state" SET DEFAULT 'SUBMITTED';

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "name" DROP NOT NULL,
ALTER COLUMN "role" DROP NOT NULL;

-- DropTable
DROP TABLE "public"."Approval";

-- CreateTable
CREATE TABLE "ApprovalRule" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "mode" "RuleMode" NOT NULL,
    "percentRequired" INTEGER,
    "threshold" INTEGER,
    "specificApprover" TEXT,
    "category" "Category",
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ApprovalRule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Policy" (
    "id" TEXT NOT NULL,
    "category" "Category" NOT NULL,
    "amountCap" INTEGER,
    "maxClaimsPerMonth" INTEGER,
    "vendorWhitelist" TEXT,
    "receiptRequired" BOOLEAN NOT NULL DEFAULT true,
    "weekendFlag" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Policy_pkey" PRIMARY KEY ("id")
);
