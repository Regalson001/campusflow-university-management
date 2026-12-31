import { Building2, MapPin, Mail, Phone, Star } from "lucide-react";
import type { ProcurementSupplier } from "../procurement.types";

interface Props {
  supplier: ProcurementSupplier;
}

export default function SupplierCard({ supplier }: Props) {
  const statusStyles: Record<string, string> = {
    active: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    suspended: "bg-rose-50 text-rose-700",
    inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Building2 size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900">{supplier.name}</h3>
            <p className="mt-1 text-xs text-slate-500">{supplier.category}</p>
          </div>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[supplier.status]}`}>
          {supplier.status}
        </span>
      </div>

      <div className="mt-5 space-y-2.5 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <MapPin size={15} /> {supplier.location}
        </p>
        <p className="flex items-center gap-2">
          <Mail size={15} /> {supplier.email}
        </p>
        <p className="flex items-center gap-2">
          <Phone size={15} /> {supplier.phone}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-500">
          Contact: {supplier.contactPerson}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600">
          <Star size={15} fill="currentColor" /> {supplier.rating.toFixed(1)}
        </span>
      </div>
    </article>
  );
}
