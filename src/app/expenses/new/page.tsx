"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import toast from "react-hot-toast";

export default function SubmitExpense() {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    title: "", category: "TRAVEL", amount: "", currency: "INR",
    date: "", description: "",
  });

  const { data: rules = [] } = useQuery({
    queryKey: ["approval-rules"],
    queryFn: async () => (await api.get("/approval-rules")).data,
  });

  const preview = (() => {
    if (!form.amount) return null;
    const amt = Number(form.amount);
    const hits = rules.filter((r: any) => {
      const catOk = !r.category || r.category === form.category;
      const thrOk = !r.threshold || amt >= r.threshold;
      return catOk && thrOk && r.active;
    });
    if (!hits.length) return null;
    return hits.sort((a:any,b:any)=>(b.threshold??0)-(a.threshold??0))[0];
  })();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const payload = { ...form, amount: form.amount.trim(), date: form.date };
      return (await api.post("/expenses", payload)).data;
    },
    onSuccess: () => {
      toast.success("Expense submitted");
      qc.invalidateQueries({ queryKey: ["expenses"] });
      setForm({ title:"", category:"TRAVEL", amount:"", currency:"INR", date:"", description:"" });
    },
    onError: (e:any)=> toast.error(e?.message ?? "Failed"),
  });

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="card-title">Submit Expense</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="input" placeholder="Title" value={form.title}
                 onChange={e=>setForm({...form,title:e.target.value})}/>
          <select className="input" value={form.category}
                  onChange={e=>setForm({...form,category:e.target.value})}>
            <option>TRAVEL</option><option>MEAL</option><option>OFFICE</option><option>OTHER</option>
          </select>
          <input className="input" type="number" placeholder="Amount"
                 value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
          <input className="input" placeholder="Currency" value={form.currency}
                 onChange={e=>setForm({...form,currency:e.target.value})}/>
          <input className="input md:col-span-2" type="date" value={form.date}
                 onChange={e=>setForm({...form,date:e.target.value})}/>
          <textarea className="input md:col-span-2" placeholder="Description"
                    value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
        </div>

        {preview && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs">
            <span>Rule:</span><strong>{preview.name}</strong>
            {preview.mode === "PERCENT" && <span>• {preview.percentRequired}% approvals</span>}
            {preview.mode === "SPECIFIC" && <span>• Approver: {preview.specificApprover}</span>}
          </div>
        )}

        <button onClick={()=>mutate()} disabled={isPending}
                className="mt-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2">
          {isPending? "Submitting…" : "Submit"}
        </button>
      </div>
    </div>
  );
}
