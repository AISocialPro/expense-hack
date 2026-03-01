"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

type RuleMode = "PERCENT" | "SPECIFIC" | "HYBRID";

export default function ApprovalRulesPage() {
  const qc = useQueryClient();
  const { data: rules = [], isLoading } = useQuery({
    queryKey: ["approval-rules"],
    queryFn: async () => (await api.get("/approval-rules")).data,
    refetchInterval: 3000,
  });

  const [draft, setDraft] = useState<any>({
    name: "", mode: "PERCENT", percentRequired: 50, threshold: 5000,
    specificApprover: "", active: true,
  });

  const save = useMutation({
    mutationFn: async () => (await api.post("/approval-rules", draft)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["approval-rules"] }),
  });

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="card-title">Create / Edit Rule</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="input" placeholder="Rule name" value={draft.name}
                 onChange={e=>setDraft({...draft,name:e.target.value})}/>
          <select className="input" value={draft.mode}
                  onChange={e=>setDraft({...draft,mode:e.target.value as RuleMode})}>
            <option value="PERCENT">% of approvers</option>
            <option value="SPECIFIC">Specific approver</option>
            <option value="HYBRID">Hybrid</option>
          </select>
          {(draft.mode==="PERCENT"||draft.mode==="HYBRID") && (
            <input className="input" type="number" placeholder="Minimum approval %"
                   value={draft.percentRequired??""}
                   onChange={e=>setDraft({...draft,percentRequired:Number(e.target.value||0)})}/>
          )}
          {(draft.mode==="SPECIFIC"||draft.mode==="HYBRID") && (
            <input className="input" placeholder="Specific approver (email/id)"
                   value={draft.specificApprover??""}
                   onChange={e=>setDraft({...draft,specificApprover:e.target.value})}/>
          )}
          <input className="input" type="number" placeholder="Amount threshold (₹)"
                 value={draft.threshold??""}
                 onChange={e=>setDraft({...draft,threshold:Number(e.target.value||0)})}/>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!draft.active}
                   onChange={e=>setDraft({...draft,active:e.target.checked})}/>
            Active
          </label>
        </div>
        <button onClick={()=>save.mutate()} className="mt-4 rounded bg-indigo-600 text-white text-sm px-4 py-2">Save Rule</button>
      </div>

      <div className="card">
        <div className="card-title">Rules</div>
        {isLoading ? <p className="text-sm text-gray-500">Loading…</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr><th className="th">Name</th><th className="th">Mode</th>
                  <th className="th">% Required</th><th className="th">Threshold</th>
                  <th className="th">Specific Approver</th><th className="th">Active</th></tr>
              </thead>
              <tbody>
                {rules.map((r:any)=>(
                  <tr key={r.id} className="border-t">
                    <td className="td">{r.name}</td>
                    <td className="td">{r.mode}</td>
                    <td className="td">{r.percentRequired ?? "—"}</td>
                    <td className="td">{r.threshold ?? "—"}</td>
                    <td className="td">{r.specificApprover ?? "—"}</td>
                    <td className="td">{r.active?"Active":"Inactive"}</td>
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
