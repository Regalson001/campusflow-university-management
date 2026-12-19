import { CalendarDays, Megaphone } from "lucide-react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";
import { hostelAnnouncements } from "../accommodation.data";
import { formatAccommodationDate } from "../accommodation.utils";

const priorityStyles = {
  normal: "bg-slate-100 text-slate-600",
  important: "bg-amber-50 text-amber-700",
  urgent: "bg-rose-50 text-rose-700",
};

export default function HostelAnnouncementsPage() {
  return (
    <div>
      <AccommodationSectionHeader title="Hostel Announcements" description="Stay informed about residential notices, events and important updates." />
      <div className="space-y-4">
        {hostelAnnouncements.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Megaphone size={22} /></div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}>{item.priority}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.message}</p>
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span>Audience: {item.audience}</span>
                  <span>By: {item.author}</span>
                  <span className="inline-flex items-center gap-1"><CalendarDays size={13} /> {formatAccommodationDate(item.publishedAt)}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
