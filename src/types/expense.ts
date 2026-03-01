// src/types/expense.ts
export type ExpenseState = "DRAFT" | "SUBMITTED" | "IN_APPROVAL" | "APPROVED" | "REJECTED";
export type Category = "TRAVEL" | "MEAL" | "OFFICE" | "OTHER";
export type Expense = {
  id: string;
  title: string;
  category: Category;
  amount: any;
  currency: string;
  date: string;
  description?: string | null;
  state: ExpenseState;
  ownerId: string;
  createdAt: string;
  approvedAt?: string | null;
  policyBreached?: boolean | null;
  owner?: { name?: string | null; email: string };
};
