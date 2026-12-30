import { Mail, Phone, Wrench } from "lucide-react";
import type { MaintenanceTechnician } from "../facilities.types";

const statusStyles = {
  available: "bg-emerald-50 text-emerald-700",
  busy: "bg-amber-50 text-amber-700",
  off_duty: "bg-slate-100 text-slate-600",
};

export default function TechnicianCard({
  technician,
}: {
  technician: MaintenanceTechnician;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-700">
          {technician.name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-slate-900">{technician.name}</h3>
          <p className="mt-1 text-xs capitalize text-slate-500">
            {technician.specialty} technician
          </p>
        </div>

        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[technician.status]}`}>
          {technician.status.replaceAll("_", " ")}
        </span>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <Mail size={15} /> {technician.email}
        </p>
        <p className="flex items-center gap-2">
          <Phone size={15} /> {technician.phone}
        </p>
        <p className="flex items-center gap-2">
          <Wrench size={15} /> {technician.team}
        </p>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-3">
        <p className="text-xs text-slate-500">Active assigned jobs</p>
        <p className="mt-1 text-xl font-bold text-slate-900">
          {technician.activeJobs}
        </p>
      </div>
    </article>
  );
}
