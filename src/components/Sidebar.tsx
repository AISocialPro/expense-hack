"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Receipt, ChevronDown, Settings, HelpCircle, CheckCircle, BarChart3, FileText } from "lucide-react";

function Item({ href, children }:{ href:string; children:React.ReactNode }) {
  const p = usePathname();
  const active = p === href;
  return (
    <Link href={href} className={`block rounded-lg px-3 py-2 text-sm ${active ? "bg-indigo-50 text-indigo-700" : "hover:bg-gray-100"}`}>
      {children}
    </Link>
  );
}

export default function Sidebar() {
  const [openExp, setOpenExp] = useState(true);
  const [openAppr, setOpenAppr] = useState(true);
  const [openRules, setOpenRules] = useState(true);
  const [openAnal, setOpenAnal] = useState(true);

  return (
    <aside className="w-64 border-r border-gray-200 bg-white px-3 py-4">
      <div className="flex items-center gap-2 px-2 pb-3">
        <div className="w-7 h-7 rounded bg-indigo-600 grid place-items-center text-white font-bold">₹</div>
        <div className="font-semibold">Expense Hack</div>
      </div>

      <div className="space-y-2">
        <div className="px-2 text-xs uppercase text-gray-400">Main</div>
        <Item href="/"><span className="inline-flex items-center gap-2"><LayoutDashboard size={16}/> Dashboard</span></Item>

        {/* Expenses */}
        <button onClick={() => setOpenExp(v=>!v)} className="w-full flex items-center justify-between px-3 py-2 text-sm">
          <span className="inline-flex items-center gap-2"><Receipt size={16}/> Expenses</span>
          <ChevronDown size={14} className={`transition ${openExp?"rotate-180":""}`} />
        </button>
        {openExp && (
          <div className="ml-3">
            <Item href="/expenses/new">Submit Expense</Item>
            <Item href="/expenses/my">My Expenses</Item>
            <Item href="/expenses/all">All Expenses (Finance)</Item>
          </div>
        )}

        {/* Approvals */}
        <button onClick={() => setOpenAppr(v=>!v)} className="w-full flex items-center justify-between px-3 py-2 text-sm">
          <span className="inline-flex items-center gap-2"><CheckCircle size={16}/> Approvals</span>
          <ChevronDown size={14} className={`transition ${openAppr?"rotate-180":""}`} />
        </button>
        {openAppr && (
          <div className="ml-3">
            <Item href="/approvals/pending">Pending for Me</Item>
            <Item href="/approvals/team">Team Queue (Managers)</Item>
          </div>
        )}

        {/* Rules */}
        <button onClick={() => setOpenRules(v=>!v)} className="w-full flex items-center justify-between px-3 py-2 text-sm">
          <span className="inline-flex items-center gap-2"><Settings size={16}/> Rules & Policies</span>
          <ChevronDown size={14} className={`transition ${openRules?"rotate-180":""}`} />
        </button>
        {openRules && (
          <div className="ml-3">
            <Item href="/rules/approval">Approval Rules</Item>
            <Item href="/rules/policy">Policy Checks</Item>
          </div>
        )}

        {/* Analytics */}
        <button onClick={() => setOpenAnal(v=>!v)} className="w-full flex items-center justify-between px-3 py-2 text-sm">
          <span className="inline-flex items-center gap-2"><BarChart3 size={16}/> Analytics</span>
          <ChevronDown size={14} className={`transition ${openAnal?"rotate-180":""}`} />
        </button>
        {openAnal && (
          <div className="ml-3">
            <Item href="/analytics/overview">Overview</Item>
            <Item href="/analytics/category">Category Insights</Item>
            <Item href="/analytics/employee">Employee Insights</Item>
          </div>
        )}

        <div className="px-2 text-xs uppercase text-gray-400 pt-2">Other</div>
        <Item href="/receipts">Receipts & OCR</Item>
        <Item href="/settings/company">Settings</Item>
        <Item href="/help"><span className="inline-flex items-center gap-2"><HelpCircle size={16}/> Help / Docs</span></Item>
      </div>
    </aside>
  );
}
