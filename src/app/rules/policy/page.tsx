"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useState } from "react";

export default function PolicyChecksPage() {
  const qc = useQueryClient();
  const { data: policies = [], isLoading } = useQuery({
    queryKey: ["policies"],
    queryFn: async () => (await api.get("/policies")).data,
    refetchInterval: 3000,
  });

  const [draft, setDraft] = useState<any>({
    category: "TRAVEL", amountCap: 5000, maxClaimsPerMonth: 10,
    receiptRequired: true, weekendFlag: true, active: true,
  });

  const save = useMutation({
    mutationFn: async () => (await api.post("/policies", draft)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["policies"] }),
  });

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="card-title">Create / Update Policy</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <select className="input" value={draft.category}
                  onChange={e=>setDraft({...draft,category:e.target.value})}>
            <option>TRAVEL</option><option>MEAL</option><option>OFFICE</option><option>OTHER</option>
          </select>
          <input className="input" type="number" placeholder="Amount cap (₹)"
                 value={draft.amountCap??""} onChange={e=>setDraft({...draft,amountCap:Number(e.target.value||0)})}/>
          <input className="input" type="number" placeholder="Max claims / month"
                 value={draft.maxClaimsPerMonth??""} onChange={e=>setDraft({...draft,maxClaimsPerMonth:Number(e.target.value||0)})}/>
          <input className="input" placeholder="Vendor whitelist (comma separated)"
                 value={draft.vendorWhitelist??""} onChange={e=>setDraft({...draft,vendorWhitelist:e.target.value})}/>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!draft.receiptRequired}
                   onChange={e=>setDraft({...draft,receiptRequired:e.target.checked})}/> Receipt required
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!draft.weekendFlag}
                   onChange={e=>setDraft({...draft,weekendFlag:e.target.checked})}/> Weekend flag
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!draft.active}
                   onChange={e=>setDraft({...draft,active:e.target.checked})}/> Active
          </label>
        </div>
        <button onClick={()=>save.mutate()} className="mt-4 rounded bg-indigo-600 text-white text-sm px-4 py-2">Save Policy</button>
      </div>

      <div className="card">
        <div className="card-title">Policies</div>
        {isLoading? <p className="text-sm text-gray-500">Loading…</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr><th className="th">Category</th><th className="th">Amount Cap</th>
                  <th className="th">Max / Month</th><th className="th">Receipt</th>
                  <th className="th">Weekend</th><th className="th">Active</th></tr>
              </thead>
              <tbody>
                {policies.map((p:any)=>(
                  <tr key={p.id} className="border-t">
                    <td className="td">{p.category}</td>
                    <td className="td">{p.amountCap ?? "—"}</td>
                    <td className="td">{p.maxClaimsPerMonth ?? "—"}</td>
                    <td className="td">{p.receiptRequired ? "Yes":"No"}</td>
                    <td className="td">{p.weekendFlag ? "On":"Off"}</td>
                    <td className="td">{p.active ? "Active":"Inactive"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
