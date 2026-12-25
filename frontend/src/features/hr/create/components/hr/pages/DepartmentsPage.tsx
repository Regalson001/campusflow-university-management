import { Building2, MapPin, Plus, Users } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import { demoDepartments } from "../hr.data";

export default function DepartmentsPage() {
  return (
    <div>
      <HRPageHeader
        title="Departments"
        description="View university departments, leadership and staff distribution."
        action={
          <button onClick={() => window.alert("Department creation requires backend integration.")} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
            <Plus size={16} /> Add department
          </button>
        }
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {demoDepartments.map((department) => (
          <article key={department.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Building2 size={22} /></div>
              <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{department.code}</span>
            </div>
            <h2 className="mt-5 text-lg font-bold text-slate-900">{department.name}</h2>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{department.description}</p>
            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Users size={16} className="text-indigo-500" /> {department.staffCount} staff members</p>
              <p className="flex items-center gap-2"><MapPin size={16} className="text-indigo-500" /> {department.location}</p>
              <p>Department head: <strong className="text-slate-800">{department.head}</strong></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
