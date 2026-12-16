import type { ClearanceItem } from "../student-lifecycle.types";
import { getClearanceProgress } from "../student-lifecycle.utils";

export default function ClearanceChecklist({
  items,
  onStatusChange,
}: {
  items: ClearanceItem[];
  onStatusChange?: (id: string, status: ClearanceItem["status"]) => void;
}) {
  const progress = getClearanceProgress(items);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">Graduation clearance</h3>
          <p className="mt-1 text-sm text-slate-500">
            Department verification checklist
          </p>
        </div>
        <span className="text-lg font-bold text-indigo-700">{progress}%</span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-5 divide-y divide-slate-100">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">{item.label}</p>
              <p className="text-xs text-slate-500">{item.department}</p>
              {item.notes && (
                <p className="mt-1 text-xs text-rose-600">{item.notes}</p>
              )}
            </div>
            <select
              value={item.status}
              onChange={(event) =>
                onStatusChange?.(
                  item.id,
                  event.target.value as ClearanceItem["status"],
                )
              }
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="cleared">Cleared</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        ))}
      </div>
    </section>
  );
}
