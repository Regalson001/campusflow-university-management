import { Building2, Clock, UserRound } from "lucide-react";
import type { VisitorRecord } from "../security.types";
import VisitorStatusBadge from "./VisitorStatusBadge";

export default function VisitorCard({
  visitor,
  onCheckIn,
  onCheckOut,
}: {
  visitor: VisitorRecord;
  onCheckIn?: (id: string) => void;
  onCheckOut?: (id: string) => void;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
            <UserRound size={21} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{visitor.fullName}</h3>
            <p className="text-xs text-slate-500">{visitor.identificationReference}</p>
          </div>
        </div>
        <VisitorStatusBadge status={visitor.status} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2"><Building2 size={15} /> {visitor.destination}</p>
        <p>Host: <strong>{visitor.hostName}</strong></p>
        <p>Purpose: {visitor.purpose}</p>
        <p className="flex items-center gap-2 text-xs text-slate-400"><Clock size={14} /> Expected: {visitor.expectedAt}</p>
      </div>

      {(onCheckIn || onCheckOut) && (
        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
          {visitor.status === "expected" && onCheckIn && (
            <button onClick={() => onCheckIn(visitor.id)} className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white">
              Check in
            </button>
          )}
          {visitor.status === "checked_in" && onCheckOut && (
            <button onClick={() => onCheckOut(visitor.id)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700">
              Check out
            </button>
          )}
        </div>
      )}
    </article>
  );
}
