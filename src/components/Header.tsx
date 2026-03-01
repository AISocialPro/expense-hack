"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, Search } from "lucide-react";

export default function Header() {
  const [date, setDate] = useState("");
  useEffect(() => {
    setDate(
      new Intl.DateTimeFormat("en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }).format(new Date())
    );
  }, []);

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="mx-auto max-w-[1440px] px-6 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-[18px] font-semibold">Dashboard</h1>
          {date && <p className="text-[12px] text-gray-500">{date}</p>}
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input className="outline-none text-sm" placeholder="Search..." />
          </div>
          <Link href="/expenses/new" className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2">
            + Submit Expense
          </Link>
          <Bell className="w-5 h-5 text-gray-500" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold grid place-items-center">N</div>
            <span className="text-sm">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
