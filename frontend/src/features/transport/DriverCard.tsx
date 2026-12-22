import { Phone, ShieldCheck, UserRound } from "lucide-react";
import type { TransportDriver } from "../transport.types";

export default function DriverCard({ driver }: { driver: TransportDriver }) {
  const statusStyle = {
    available: "bg-emerald-50 text-emerald-700",
    on_duty: "bg-blue-50 text-blue-700",
    off_duty: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-slate-100 p-3 text-slate-600">
          <UserRound size={23} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-slate-900">{driver.name}</h3>
          <p className="text-xs text-slate-500">{driver.licenceNumber}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[driver.status]}`}>
          {driver.status.replace("_", " ")}
        </span>
      </div>
      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <p className="flex items-center gap-2"><Phone size={15} /> {driver.phone}</p>
        <p className="flex items-center gap-2"><ShieldCheck size={15} /> Licence expires: {driver.licenceExpiry}</p>
      </div>
      <p className="mt-4 border-t border-slate-100 pt-4 text-sm">
        <span className="font-bold text-slate-900">{driver.tripsCompleted}</span>
        <span className="ml-1 text-slate-500">completed trips</span>
      </p>
    </div>
  );
}
