import { useState } from "react";
import { Plus, Gift, Wallet } from "lucide-react";
import { demoBenefits } from "../hr.data";
import type { StaffBenefit } from "../hr.types";
import { formatKES } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";

export default function BenefitsAndReimbursementsPage() {
  const [benefits, setBenefits] = useState(demoBenefits);
  const [staffName, setStaffName] = useState("");
  const [benefitType, setBenefitType] = useState("Travel reimbursement");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item: StaffBenefit = {
      id: `BEN-${Date.now()}`,
      staffId: "DEMO-STAFF",
      staffName,
      benefitType,
      description,
      amount,
      status: "pending",
    };
    setBenefits((current) => [item, ...current]);
    setStaffName("");
    setDescription("");
    setAmount(0);
  }

  function updateStatus(id: string, status: StaffBenefit["status"]) {
    setBenefits((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Staff Benefits & Reimbursements" description="Record employee benefits and review expense reimbursement requests." />

      <form onSubmit={submit} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Submit a benefit or reimbursement request</h2>
        <input required value={staffName} onChange={(e) => setStaffName(e.target.value)} placeholder="Employee name" className="rounded-lg border p-3 text-sm" />
        <select value={benefitType} onChange={(e) => setBenefitType(e.target.value)} className="rounded-lg border p-3 text-sm">
          <option>Travel reimbursement</option>
          <option>Professional development</option>
          <option>Medical benefit</option>
          <option>Equipment reimbursement</option>
          <option>Other staff benefit</option>
        </select>
        <input required type="number" min={1} value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} placeholder="Amount (KES)" className="rounded-lg border p-3 text-sm" />
        <input required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="rounded-lg border p-3 text-sm" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} /> Submit request</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {benefits.map((item) => (
          <div key={item.id} className="rounded-2xl border bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Gift /></div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize">{item.status}</span>
            </div>
            <h3 className="mt-4 font-bold text-slate-900">{item.benefitType}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.staffName}</p>
            <p className="mt-3 text-sm text-slate-600">{item.description}</p>
            <p className="mt-3 flex items-center gap-2 font-bold text-indigo-700"><Wallet size={17} /> {formatKES(item.amount)}</p>
            {item.status === "pending" && (
              <div className="mt-4 flex gap-2">
                <button onClick={() => updateStatus(item.id, "approved")} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white">Approve</button>
                <button onClick={() => updateStatus(item.id, "rejected")} className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600">Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
