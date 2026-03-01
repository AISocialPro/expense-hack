"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toNum, fmt } from "@/lib/money";

export default function AnalyticsOverview() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["analytics-overview"],
    queryFn: async () => (await api.get("/expenses")).data,
    refetchInterval: 3000,
  });

  if (isLoading) return <div>Loading…</div>;

  const total = data.reduce((s:any,e:any)=> s+toNum(e.amount),0);
  const approved = data.filter((e:any)=>e.state==="APPROVED");
  const approvedAmt = approved.reduce((s:any,e:any)=> s+toNum(e.amount),0);
  const pending = data.filter((e:any)=>["SUBMITTED","IN_APPROVAL"].includes(e.state));
  const breaches = data.filter((e:any)=>e.policyBreached);
  const breachRate = data.length ? (breaches.length/data.length)*100 : 0;

  const avgCycleDays = (() => {
    const arr = approved.map((e:any)=>{
      if(!e.approvedAt) return null;
      const a=new Date(e.approvedAt).getTime(), c=new Date(e.createdAt).getTime();
      const d=(a-c)/(1000*60*60*24); return Number.isFinite(d)?d:null;
    }).filter(Boolean) as number[];
    return arr.length? arr.reduce((s,v)=>s+v,0)/arr.length : 0;
  })();

  const catTotals = ["TRAVEL","MEAL","OFFICE","OTHER"].map(cat=>({
    cat, sum: data.filter((e:any)=>e.category===cat).reduce((s:any,e:any)=>s+toNum(e.amount),0)
  }));
  const grand = catTotals.reduce((s,x)=>s+x.sum,0)||1;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPI title="Total Expenses" value={`${fmt(total)} INR`} />
        <KPI title="Approved" value={`${fmt(approvedAmt)} INR`} />
        <KPI title="Pending Count" value={pending.length} />
        <KPI title="Breach Rate" value={`${fmt(breachRate,1)}%`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <h2 className="text-sm text-gray-500">Avg Approval Time</h2>
          <p className="text-2xl font-bold">{fmt(avgCycleDays,1)} days</p>
        </div>

        <div className="card">
          <div className="card-title">Category Mix</div>
          <div className="w-full h-6 rounded bg-gray-100 overflow-hidden flex">
            {catTotals.map(x=>(
              <div key={x.cat} style={{width:`${(x.sum/grand)*100}%`}} className="h-full" data-cat={x.cat}/>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2 text-xs text-gray-600">
            {catTotals.map(x=>(
              <div key={x.cat} className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded" style={{background:colorFor(x.cat)}}/>
                <span>{x.cat}</span>
                <span className="ml-auto">{fmt(x.sum)}</span>
              </div>
            ))}
          </div>
        </div>

        <MonthlyBars data={data}/>
      </div>
    </div>
  );
}
function KPI({ title, value }:{title:string; value:any}) {
  return <div className="card text-center"><h2 className="text-sm text-gray-500">{title}</h2><p className="text-2xl font-bold">{value}</p></div>;
}
function colorFor(cat:string){ switch(cat){case"TRAVEL":return"#2563EB";case"MEAL":return"#10B981";case"OFFICE":return"#F59E0B";default:return"#06B6D4";}}
function MonthlyBars({data}:{data:any[]}) {
  const map=new Map<string,number>();
  for(const e of data){
    const d=new Date(e.createdAt), key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
    map.set(key,(map.get(key)||0)+toNum(e.amount));
  }
  const rows=Array.from(map.entries()).sort((a,b)=>a[0]<b[0]?-1:1);
  const max=rows.reduce((m,[,v])=>v>m?v:m,1);
  return (
    <div className="card">
      <div className="card-title">Monthly (INR)</div>
      <div className="space-y-2">
        {rows.map(([k,v])=>(
          <div key={k} className="flex items-center gap-3">
            <div className="w-20 text-xs text-gray-500">{k}</div>
            <div className="flex-1 h-3 bg-gray-100 rounded overflow-hidden">
              <div className="h-full rounded" style={{width:`${(v/max)*100}%`, background:"#2563EB"}}/>
            </div>
            <div className="w-24 text-right text-xs text-gray-600">{fmt(v)}</div>
          </div>
        ))}
        {rows.length===0 && <p className="text-sm text-gray-500">No data yet.</p>}
      </div>
    </div>
  );
}
