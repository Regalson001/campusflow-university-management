import { CalendarClock, ClipboardList, UserRound } from "lucide-react";
import type { WorkOrder } from "../facilities.types";
import { formatFacilityDate, formatKES } from "../facilities.utils";
import MaintenancePriorityBadge from "./MaintenancePriorityBadge";

export default function WorkOrderCard({
  order,
}: {
  order: WorkOrder;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-400">{order.id}</p>
          <h3 className="mt-1 font-bold text-slate-900">{order.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{order.buildingName}</p>
        </div>
        <MaintenancePriorityBadge priority={order.priority} />
      </div>

      <div className="mt-4 space-y-3 text-sm text-slate-500">
        <p className="flex items-center gap-2">
          <UserRound size={15} /> {order.technician}
        </p>
        <p className="flex items-center gap-2">
          <ClipboardList size={15} /> {order.department}
        </p>
        <p className="flex items-center gap-2">
          <CalendarClock size={15} /> Due {formatFacilityDate(order.dueDate)}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold capitalize text-slate-600">
          {order.status.replaceAll("_", " ")}
        </span>
        <span className="text-sm font-bold text-slate-900">
          {formatKES(order.estimatedCost)}
        </span>
      </div>
    </article>
  );
}
