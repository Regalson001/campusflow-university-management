import { Bell, CalendarDays } from "lucide-react";
import { demoAnnouncements } from "../accommodation.data";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function HostelAnnouncementsPage() {
  return (
    <div>
      <AccommodationSectionHeader title="Hostel announcements" description="Important updates and notices for campus residents." />

      <div className="max-w-4xl space-y-4">
        {demoAnnouncements.map((announcement) => (
          <article key={announcement.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Bell size={20} /></div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-bold text-slate-900">{announcement.title}</h2>
                  {announcement.priority === "important" && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Important</span>}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{announcement.message}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span>{announcement.audience}</span>
                  <span className="flex items-center gap-1"><CalendarDays size={13} /> {announcement.publishedAt}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
