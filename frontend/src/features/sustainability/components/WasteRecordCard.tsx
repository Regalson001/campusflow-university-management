
import { MapPin, CalendarDays, Recycle } from "lucide-react";
import type { WasteRecord } from "../sustainability.types";
import { WASTE_CATEGORY_LABELS } from "../sustainability.constants";
import { formatSustainabilityDate } from "../sustainability.utils";
import SustainabilityStatusBadge from "./SustainabilityStatusBadge";

export default function WasteRecordCard({
  record,
}: {
  record: WasteRecord;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
          <Recycle size={21} />
        </div>
        <SustainabilityStatusBadge status={record.status} />
      </div>
      <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
        {WASTE_CATEGORY_LABELS[record.category]}
      </h3>
      <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
        {record.quantityKg.toLocaleString()} kg
      </p>
      <div className="mt-4 space-y-2 text-xs text-slate-500">
        <p className="flex items-center gap-2">
          <MapPin size={14} /> {record.location}
        </p>
        <p className="flex items-center gap-2">
          <CalendarDays size={14} />{" "}
          {formatSustainabilityDate(record.collectionDate)}
        </p>
        <p>Collector: {record.collector}</p>
        <p>Method: {record.disposalMethod}</p>
      </div>
    </article>
  );
}
