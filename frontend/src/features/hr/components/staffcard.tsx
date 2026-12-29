import { Mail, Phone, Building2, ArrowRight } from "lucide-react";
import type { StaffMember } from "../hr.types";
import StaffStatusBadge from "./StaffStatusBadge";

interface Props {
  staff: StaffMember;
  onView?: (id: string) => void;
}

export default function StaffCard({ staff, onView }: Props) {
  const name = `${staff.firstName} ${staff.lastName}`;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700">
            {staff.firstName.charAt(0)}{staff.lastName.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{name}</h3>
            <p className="text-xs text-slate-500">{staff.staffNumber}</p>
          </div>
        </div>
        <StaffStatusBadge status={staff.status} />
      </div>

      <p className="mt-4 font-semibold text-slate-700">{staff.position}</p>

      <div className="mt-3 space-y-2 text-sm text-slate-500">
        <p className="flex items-center gap-2"><Building2 size={15} /> {staff.department}</p>
        <p className="flex items-center gap-2"><Mail size={15} /> {staff.email}</p>
        <p className="flex items-center gap-2"><Phone size={15} /> {staff.phone}</p>
      </div>

      <button
        onClick={() => onView?.(staff.id)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
      >
        View staff profile <ArrowRight size={16} />
      </button>
    </article>
  );
}
