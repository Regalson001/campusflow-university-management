import { BusFront, CalendarDays, CreditCard } from "lucide-react";
import type { TransportPass } from "../transport.types";
import { demoRoutes } from "../transport.data";
import { formatKES } from "../transport.utils";

export default function TransportPassCard({ pass }: { pass: TransportPass }) {
  const route = demoRoutes.find((item) => item.id === pass.routeId);

  const statusStyles = {
    active: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    expired: "bg-red-100 text-red-700",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-gradient-to-r from-blue-950 to-blue-700 p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
              CampusFlow Transport
            </p>
            <h3 className="mt-2 text-xl font-bold">Student Travel Pass</h3>
          </div>
          <BusFront size={32} />
        </div>
        <p className="mt-5 text-sm text-blue-100">{pass.studentName}</p>
        <p className="font-mono text-sm">{pass.studentNumber}</p>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Pass reference</span>
          <span className="font-mono text-sm font-semibold">{pass.id}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Route</span>
          <span className="text-sm font-semibold">{route?.name ?? "Unassigned"}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-slate-500"><CalendarDays size={15} /> Valid until</span>
          <span className="text-sm font-semibold">{pass.validUntil}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-slate-500"><CreditCard size={15} /> Amount</span>
          <span className="font-bold">{formatKES(pass.amount)}</span>
        </div>
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[pass.status]}`}>
          {pass.status}
        </span>
      </div>
    </div>
  );
}
