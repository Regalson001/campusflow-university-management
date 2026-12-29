import { useState } from "react";
import { Building2, Plus, Users } from "lucide-react";
import { demoDepartments } from "../hr.data";
import type { Department } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";
import { formatKES } from "../hr.utils";

export default function DepartmentManagementPage() {
  const [departments, setDepartments] = useState(demoDepartments);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [head, setHead] = useState("");
  const [location, setLocation] = useState("");

  function addDepartment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item: Department = {
      id: `DEP-${Date.now()}`,
      name,
      code: code.toUpperCase(),
      head,
      staffCount: 0,
      location,
      budget: 0,
    };
    setDepartments((current) => [...current, item]);
    setName("");
    setCode("");
    setHead("");
    setLocation("");
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Department Management" description="Manage university departments, department heads and staffing allocations." />

      <form onSubmit={addDepartment} className="grid gap-3 rounded-2xl border bg-white p-5 md:grid-cols-2">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Department name" className="rounded-lg border p-3 text-sm" />
        <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="Department code" className="rounded-lg border p-3 text-sm" />
        <input required value={head} onChange={(e) => setHead(e.target.value)} placeholder="Department head" className="rounded-lg border p-3 text-sm" />
        <input required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="rounded-lg border p-3 text-sm" />
        <button className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white md:col-span-2"><Plus size={16} className="mr-2 inline" /> Add department</button>
      </form>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <div key={department.id} className="rounded-2xl border bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Building2 size={22} /></div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{department.code}</span>
            </div>
            <h2 className="mt-4 font-bold text-slate-900">{department.name}</h2>
            <p className="mt-1 text-sm text-slate-500">Head: {department.head}</p>
            <div className="mt-4 space-y-2 border-t pt-4 text-sm text-slate-500">
              <p className="flex items-center gap-2"><Users size={15} /> {department.staffCount} staff members</p>
              <p>{department.location}</p>
              <p>Sample budget: {formatKES(department.budget)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
