import { Users, ShieldCheck, MessageCircle } from "lucide-react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function RoommateManagementPage() {
  const roommates = [
    { name: "James Otieno", id: "CS/2026/002", programme: "Diploma in Computer Science", status: "Confirmed" },
  ];

  return (
    <div>
      <AccommodationSectionHeader title="Roommate Information" description="View your current room-sharing information and residential contacts." />
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Users size={22} /></div>
            <div><h2 className="font-bold text-slate-900">Room A101</h2><p className="text-sm text-slate-500">Riverside Residence · Double room</p></div>
          </div>
          <div className="mt-6 space-y-4">
            {roommates.map((person) => (
              <div key={person.id} className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">{person.name.split(" ").map((part) => part[0]).join("")}</div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900">{person.name}</p>
                  <p className="text-xs text-slate-500">{person.id} · {person.programme}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{person.status}</span>
              </div>
            ))}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck className="text-emerald-600" size={22} />
            <h3 className="mt-3 font-bold text-slate-900">Residential guidelines</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Respect shared spaces, keep noise at appropriate levels and follow the institution's accommodation policy.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <MessageCircle className="text-blue-600" size={22} />
            <h3 className="mt-3 font-bold text-slate-900">Need assistance?</h3>
            <p className="mt-2 text-sm text-slate-500">Contact your hostel warden through the official campus communication channels.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
