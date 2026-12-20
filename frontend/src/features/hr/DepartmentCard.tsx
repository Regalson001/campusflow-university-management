import { Building2, Users, Wallet } from "lucide-react";
import type { Department } from "../hr.types";
import { formatHRKES } from "../hr.utils";

export default function DepartmentCard({ department }: { department: Department }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Building2 size={22} /></div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{department.code}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{department.name}</h3>
      <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">{department.description}</p>
      <p className="mt-4 text-xs text-slate-500">Department head</p>
      <p className="font-semibold text-slate-800">{department.head}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
        <div><Users size={16} className="text-blue-600" /><p className="mt-1 font-bold text-slate-900">{department.staffCount}</p><p className="text-xs text-slate-500">Staff members</p></div>
        <div><Wallet size={16} className="text-emerald-600" /><p className="mt-1 font-bold text-slate-900">{formatHRKES(department.budget)}</p><p className="text-xs text-slate-500">Sample budget</p></div>
      </div>
    </article>
  );
}
