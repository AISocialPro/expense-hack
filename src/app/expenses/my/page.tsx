"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toNum, fmt } from "@/lib/money";

export default function MyExpenses() {
  const { data = [] } = useQuery({
    queryKey: ["expenses","my"],
    queryFn: async () => (await api.get("/expenses?scope=my")).data,
    refetchInterval: 3000,
  });

  function exportCSV(){
    const headers = ["ID","Date","Title","Category","Amount","Currency","State"];
    const rows = data.map((e:any)=>[e.id, e.date?.slice(0,10), e.title, e.category, toNum(e.amount), e.currency, e.state]);
    const csv = [headers, ...rows].map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv], {type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="my-expenses.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">My Expenses</h2>
        <button onClick={exportCSV} className="rounded bg-gray-800 text-white text-sm px-3 py-1.5">Export CSV</button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="th">ID</th><th className="th">Date</th><th className="th">Title</th>
              <th className="th">Category</th><th className="th">Amount</th><th className="th">State</th>
            </tr>
          </thead>
          <tbody>
            {data.map((e:any)=>(
              <tr key={e.id} className="border-t">
                <td className="td font-mono">{e.id.slice(0,6)}</td>
                <td className="td">{e.date?.slice(0,10) ?? "—"}</td>
                <td className="td">{e.title}</td>
                <td className="td">{e.category}</td>
                <td className="td">{fmt(e.amount)} {e.currency}</td>
                <td className="td"><StateChip s={e.state}/></td>
              </tr>
            ))}
            {data.length===0 && <tr><td className="td" colSpan={6}>No expenses yet — submit your first expense.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function StateChip({s}:{s:string}) {
  const map:any={ DRAFT:"bg-gray-100 text-gray-700", SUBMITTED:"bg-indigo-100 text-indigo-700",
    IN_APPROVAL:"bg-amber-100 text-amber-700", APPROVED:"bg-green-100 text-green-700", REJECTED:"bg-red-100 text-red-700" };
  return <span className={`px-2 py-0.5 rounded text-[11px] ${map[s]||"bg-gray-100"}`}>{s}</span>;
}
