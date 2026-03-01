"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { fmt } from "@/lib/money";

export default function PendingForMe() {
  const { data = [] } = useQuery({
    queryKey: ["approvals-me"],
    queryFn: async () => (await api.get("/expenses?scope=pending_for_me")).data,
    refetchInterval: 3000,
  });

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Pending for Me</h2>
      <div className="grid md:grid-cols-2 gap-3">
        {data.map((e:any)=>(
          <div key={e.id} className="card">
            <div className="flex items-center justify-between">
              <div className="font-medium">{e.title}</div>
              <SLA createdAt={e.createdAt}/>
            </div>
            <div className="text-xs text-gray-600 mt-1">{e.category} • {fmt(e.amount)} {e.currency}</div>
            <div className="mt-3 flex gap-2">
              <button className="rounded bg-green-600 text-white text-xs px-3 py-1">Approve</button>
              <button className="rounded bg-red-600 text-white text-xs px-3 py-1">Reject</button>
              <button className="rounded bg-gray-200 text-xs px-3 py-1">Request Info</button>
            </div>
          </div>
        ))}
        {data.length===0 && <div className="text-sm text-gray-500">Nothing pending on you.</div>}
      </div>
    </div>
  );
}
function SLA({createdAt}:{createdAt:string}) {
  const ageHrs=(Date.now()-new Date(createdAt).getTime())/(1000*60*60);
  let color="bg-green-100 text-green-700"; if(ageHrs>24) color="bg-amber-100 text-amber-700"; if(ageHrs>48) color="bg-red-100 text-red-700";
  return <span className={`px-2 py-0.5 rounded text-[11px] ${color}`}>SLA: {ageHrs.toFixed(1)}h</span>;
}
