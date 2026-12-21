import { Users, ShieldCheck } from "lucide-react";
import AccommodationSectionHeader from "../components/AccommodationSectionHeader";

export default function RoommateManagementPage() {
  return (
    <div>
      <AccommodationSectionHeader title="Roommate management" description="Review your current room-sharing information and residential expectations." />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Users size={22} /></div>
            <div><h2 className="font-bold">Current room assignment</h2><p className="text-xs text-slate-500">Demo accommodation record</p></div>
          </div>
          <div className="mt-6 space-y-4 text-sm">
            <div><p className="text-slate-400">Hostel</p><p className="font-semibold">Sunrise Residence</p></div>
            <div><p className="text-slate-400">Room</p><p className="font-semibold">A-101</p></div>
            <div><p className="text-slate-400">Roommate</p><p className="font-semibold">Assigned student (demo record)</p></div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600"><ShieldCheck size={22} /></div>
            <h2 className="font-bold">Shared living guidelines</h2>
          </div>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-600">
            <li>Respect your roommate's personal belongings and privacy.</li>
            <li>Agree on a reasonable cleaning schedule.</li>
            <li>Observe residence quiet hours.</li>
            <li>Report serious disputes to the hostel warden.</li>
            <li>Do not share room access credentials with other people.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
