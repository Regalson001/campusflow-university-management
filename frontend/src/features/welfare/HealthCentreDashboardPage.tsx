import { CalendarDays, ClipboardList, ShieldCheck, Users } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatCard from "../components/WelfareStatCard";
import WelfareStatusBadge from "../components/WelfareStatusBadge";
import { demoAppointments } from "../welfare.data";

export default function HealthCentreDashboardPage() {
  const healthAppointments = demoAppointments.filter(
    (item) => item.appointmentType === "health",
  );

  return (
    <div>
      <WelfarePageHeader
        title="Health centre dashboard"
        description="Review health appointment administration and service activity."
        eyebrow="AUTHORIZED HEALTH CENTRE STAFF"
      />

      <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        This demonstration dashboard displays appointment scheduling metadata
        only. Clinical records, diagnoses and treatment information must be
        managed through an appropriately secured health-record system.
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <WelfareStatCard label="Appointments" value={healthAppointments.length} description="Sample health appointments" icon={CalendarDays} />
        <WelfareStatCard label="Requested" value={healthAppointments.filter((a) => a.status === "requested").length} description="Awaiting confirmation" icon={ClipboardList} tone="amber" />
        <WelfareStatCard label="Confirmed" value={healthAppointments.filter((a) => a.status === "confirmed").length} description="Confirmed demo appointments" icon={ShieldCheck} tone="emerald" />
      </div>

      <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex items-center gap-2">
            <Users className="text-indigo-600" />
            <h2 className="font-bold text-slate-900">Appointment queue</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Reference</th>
                <th className="px-5 py-4">Student number</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Time</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {healthAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td className="px-5 py-4 font-semibold text-slate-800">{appointment.reference}</td>
                  <td className="px-5 py-4 text-slate-600">{appointment.studentNumber}</td>
                  <td className="px-5 py-4 text-slate-600">{appointment.appointmentDate}</td>
                  <td className="px-5 py-4 text-slate-600">{appointment.appointmentTime}</td>
                  <td className="px-5 py-4"><WelfareStatusBadge status={appointment.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
