"use client";
import { useState } from "react";

export default function ReceiptsPage() {
  const [text, setText] = useState("");
  const parsed = parseReceipt(text);
  return (
    <div className="space-y-4">
      <div className="card">
        <div className="card-title">Receipts & OCR (Quick Parse)</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea className="input h-48" placeholder="Paste receipt text here…"
                    value={text} onChange={e=>setText(e.target.value)} />
          <div className="text-sm space-y-1">
            <div><span className="text-gray-500">Amount:</span> <b>{parsed.amount ?? "—"}</b></div>
            <div><span className="text-gray-500">Currency:</span> <b>{parsed.currency ?? "—"}</b></div>
            <div><span className="text-gray-500">Date:</span> <b>{parsed.date ?? "—"}</b></div>
            <div><span className="text-gray-500">Vendor:</span> <b>{parsed.vendor ?? "—"}</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}
function parseReceipt(t:string){
  const amt=t.match(/(?:₹|\$)?\s*([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]{1,2})|[0-9]+(?:\.[0-9]{1,2})?)/);
  const currency=/₹|INR/i.test(t)?"INR":(/\$|USD/i.test(t)?"USD":undefined);
  const date=t.match(/\b(\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}[/-]\d{1,2}[/-]\d{1,2})\b/);
  const vendor=t.match(/(?:Vendor|Store|Merchant|Hotel|Restaurant)[:\s]+([A-Za-z0-9 &.'-]+)/i);
  return { amount:amt?.[1], currency, date:date?.[1], vendor:vendor?.[1]?.trim() };
}
