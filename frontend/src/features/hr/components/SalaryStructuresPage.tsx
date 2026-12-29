import { useState } from "react";
import { Plus, Wallet } from "lucide-react";
import { demoSalaryStructures } from "../hr.data";
import type { SalaryStructure } from "../hr.types";
import { formatKES } from "../hr.utils";
import HRPageHeader from "../components/HRPageHeader";

export default function SalaryStructuresPage() {
  const [structures, setStructures] = useState(demoSalaryStructures);
  const [grade, setGrade] = useState("");
  const [title, setTitle] = useState("");
  const [minimum, setMinimum] = useState(50000);
  const [maximum, setMaximum] = useState(70000);

  function addStructure(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (maximum < minimum) return;

    const item: SalaryStructure = {
      id: `SAL-${Date.now()}`,
      grade,
      title,
      minimumSalary: minimum,
      maximumSalary: maximum,
      housingAllowance: 0,
      transportAllowance: 0,
    };
    setStructures((current) => [...current, item]);
    setGrade("");
    setTitle("");
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Salary Structures" description="Maintain illustrative salary grades and allowance structures." />

      <form onSubmit={addStructure} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <input required value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="Grade code" className="rounded-lg border p-3 text-sm" />
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job grade title" className="rounded-lg border p-3 text-sm" />
        <label className="text-xs text-slate-500">Minimum salary<input required type="number" min={0} value={minimum} onChange={(e) => setMinimum(Number(e.target.value))} className="mt-1 w-full rounded-lg border p-3 text-sm" /></label>
        <label className="text-xs text-slate-500">Maximum salary<input required type="number" min={0} value={maximum} onChange={(e) => setMaximum(Number(e.target.value))} className="mt-1 w-full rounded-lg border p-3 text-sm" /></label>
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} /> Add salary grade</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {structures.map((item) => (
          <div key={item.id} className="rounded-2xl border bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Wallet /></div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{item.grade}</span>
            </div>
            <h2 className="mt-4 font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-500">Salary range</p>
            <p className="mt-1 text-lg font-bold text-indigo-700">{formatKES(item.minimumSalary)} – {formatKES(item.maximumSalary)}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4 text-xs text-slate-500">
              <p>Housing allowance<br /><strong className="text-slate-800">{formatKES(item.housingAllowance)}</strong></p>
              <p>Transport allowance<br /><strong className="text-slate-800">{formatKES(item.transportAllowance)}</strong></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
