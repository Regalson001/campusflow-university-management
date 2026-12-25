import { CalendarDays, Clock3 } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import { demoStaff } from "../hr.data";

const schedule = [
  { day: "Monday", start: "08:00", end: "17:00" },
  { day: "Tuesday", start: "08:00", end: "17:00" },
  { day: "Wednesday", start: "08:00", end: "17:00" },
  { day: "Thursday", start: "08:00", end: "17:00" },
  { day: "Friday", start: "08:00", end: "16:00" },
];

export default function StaffSchedulesPage() {
  return (
    <div>
      <HRPageHeader title="Staff schedules" description="View sample working hours and weekly staff schedules." />
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="flex items-center gap-2">
            <CalendarDays className="text-indigo-600" />
            <h2 className="font-bold text-slate-900">Standard working week</h2>
          </div>
          <div className="mt-5 divide-y divide-slate-100">
            {schedule.map((item) => (
              <div key={item.day} className="flex items-center justify-between py-4">
                <p className="font-semibold text-slate-800">{item.day}</p>
                <span className="flex items-center gap-2 text-sm text-slate-600"><Clock3 size={15} /> {item.start} – {item.end}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Staff schedule overview</h2>
          <p className="mt-1 text-sm text-slate-500">Demo employee records</p>
          <div className="mt-4 space-y-3">
            {demoStaff.slice(0, 5).map((staff) => (
              <div key={staff.id} className="rounded-xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-800">{staff.firstName} {staff.lastName}</p>
                <p className="mt-1 text-xs text-slate-500">{staff.departmentName}</p>
                <p className="mt-2 text-xs font-medium text-indigo-600">Standard weekday schedule</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">These are illustrative hours, not verified institutional employment terms. Add shift rules, holidays and individual schedules through the backend.</p>
    </div>
  );
}
