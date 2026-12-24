import { CalendarClock, MapPin, UserRound } from "lucide-react";
import type { PatrolLog } from "../security.types";
import PatrolStatusBadge from "./PatrolStatusBadge";

export default function PatrolLogCard({ patrol }: { patrol: PatrolLog }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-blue-700">{patrol.id}</p>
          <h3 className="mt-1 font-bold text-slate-900">{patrol.zone}</h3>
        </div>
        <PatrolStatusBadge status={patrol.status} />
      </div>
      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2"><UserRound size={15} /> {patrol.officerName}</p>
        <p className="flex items-center gap-2"><MapPin size={15} /> {patrol.zone}</p>
        <p className="flex items-center gap-2"><CalendarClock size={15} /> {patrol.scheduledAt}</p>
      </div>
      <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{patrol.observations}</p>
    </article>
  );
}
