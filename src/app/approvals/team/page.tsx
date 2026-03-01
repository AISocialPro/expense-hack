"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

const COLUMNS = [
  { key: "SUBMITTED", label: "Submitted" },
  { key: "IN_APPROVAL", label: "In Approval" },
  { key: "APPROVED", label: "Approved" },
  { key: "REJECTED", label: "Rejected" },
] as const;

export default function TeamKanban() {
  const { data = [] } = useQuery({
    queryKey: ["team-kanban"],
    queryFn: async () => (await api.get("/expenses?scope=team")).data,
    refetchInterval: 3000,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {COLUMNS.map((col) => (
        <div key={col.key} className="card">
          <div className="card-title">{col.label}</div>
          <div className="space-y-3">
            {data.filter((e:any)=>e.state===col.key).map((e:any)=>(
              <div key={e.id} className="rounded border p-3 bg-white">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{e.title}</div>
                  <SLA createdAt={e.createdAt}/>
                </div>
                <div className="text-xs text-gray-600 mt-1">{e.category} • {e.amount} {e.currency}</div>
              </div>
            ))}
            {data.filter((e:any)=>e.state===col.key).length===0 && (
              <div className="text-xs text-gray-500">No items.</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
function SLA({ createdAt }: { createdAt: string }) {
  const ageHrs=(Date.now()-new Date(createdAt).getTime())/(1000*60*60);
  let color="bg-green-100 text-green-700"; if(ageHrs>24) color="bg-amber-100 text-amber-700"; if(ageHrs>48) color="bg-red-100 text-red-700";
  return <span className={`px-2 py-0.5 rounded text-[11px] ${color}`}>SLA: {ageHrs.toFixed(1)}h</span>;
}
