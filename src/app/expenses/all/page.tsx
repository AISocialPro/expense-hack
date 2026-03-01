"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { fmt } from "@/lib/money";

export default function AllExpenses() {
  const { data = [] } = useQuery({
    queryKey: ["expenses","all"],
    queryFn: async () => (await api.get("/expenses?scope=all")).data,
    refetchInterval: 3000,
  });

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">All Expenses (Finance)</h2>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="th">Employee</th><th className="th">Title</th><th className="th">Category</th>
              <th className="th">Amount</th><th className="th">Receipt</th><th className="th">Policy</th>
              <th className="th">Aging</th>
            </tr>
          </thead>
          <tbody>
            {data.map((e:any)=>(
              <tr key={e.id} className="border-t">
                <td className="td">{e.owner?.name ?? e.owner?.email ?? "—"}</td>
                <td className="td">{e.title}</td>
                <td className="td">{e.category}</td>
                <td className="td">{fmt(e.amount)} {e.currency}</td>
                <td className="td">📎</td>
                <td className="td">{e.policyBreached ? <span className="px-2 py-0.5 text-[11px] bg-red-100 text-red-700 rounded">Breach</span> : "—"}</td>
                <td className="td">{hoursSince(e.createdAt)}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function hoursSince(ts:string){ return ((Date.now()-new Date(ts).getTime())/(1000*60*60)).toFixed(1); }
