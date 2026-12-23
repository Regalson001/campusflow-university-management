import { Bell, ShieldCheck } from "lucide-react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import { demoAnnouncements } from "../transport.data";

export default function TransportAnnouncementsPage() {
  const priorityStyles = {
    normal: "bg-slate-100 text-slate-700",
    important: "bg-amber-100 text-amber-800",
    urgent: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <TransportSectionHeader title="Transport Announcements" description="Service updates, schedule changes and passenger safety notices." />
      <div className="space-y-4">
        {demoAnnouncements.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                {item.category === "safety" ? <ShieldCheck size={22} /> : <Bell size={22} />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold text-slate-900">{item.title}</h2>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}>{item.priority}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.message}</p>
                <p className="mt-3 text-xs capitalize text-slate-400">{item.category} · {item.publishedAt}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
