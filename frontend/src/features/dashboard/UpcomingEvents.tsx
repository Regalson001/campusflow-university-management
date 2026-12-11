import { CalendarDays, MapPin } from "lucide-react";
import type { DashboardEvent } from "@/features/dashboard/dashboard.types";
import { formatDate } from "@/features/dashboard/dashboard.utils";

interface Props {
  events: DashboardEvent[];
}

export default function UpcomingEvents({ events }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-bold text-slate-900">
          Upcoming Events
        </h3>
        <CalendarDays size={18} className="text-slate-400" />
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <article
            key={event.id}
            className="rounded-xl border border-slate-100 p-4 transition hover:border-blue-200"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  {event.category}
                </span>

                <h4 className="mt-3 text-sm font-semibold text-slate-900">
                  {event.title}
                </h4>
              </div>

              <CalendarDays
                size={18}
                className="shrink-0 text-blue-600"
              />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              {formatDate(event.date)} · {event.time}
            </p>

            <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
              <MapPin size={13} />
              {event.location}
            </p>
          </article>
        ))}

        {events.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-500">
            No upcoming events.
          </p>
        )}
      </div>
    </div>
  );
}
