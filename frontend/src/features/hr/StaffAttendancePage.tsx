import { useState } from "react";
import { Clock3, Users, UserCheck, UserX } from "lucide-react";
import HRSectionHeader from "../components/HRSectionHeader";
import HRStatCard from "../components/HRStatCard";
import AttendanceStatusBadge from "../components/AttendanceStatusBadge";
import { staffAttendance } from "../hr.data";
import { getAttendanceCounts } from "../hr.utils";

export default function StaffAttendancePage() {
  const [selectedDate, setSelectedDate] = useState("2026-12-19");
  const [message, setMessage] = useState("");

  const records = staffAttendance.filter((item) => item.date === selectedDate);
  const counts = getAttendanceCounts(records.map((item) => item.status));

  return (
    <div>
      <HRSectionHeader title="Staff Attendance" description="Review staff attendance and working-day records." />

      <div className="mb-6 max-w-xs rounded-xl border border-slate-200 bg-white p-3">
        <label className="text-xs font-semibold text-slate-500">Attendance date</label>
        <input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} className="mt-1 w-full bg-transparent py-2 text-sm outline-none" />
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <HRStatCard title="Present" value={counts.present} description="Recorded present" icon={UserCheck} color="bg-emerald-50 text-emerald-700" />
        <HRStatCard title="Late" value={counts.late} description="Late arrivals" icon={Clock3} color="bg-amber-50 text-amber-700" />
        <HRStatCard title="Absent" value={counts.absent} description="Marked absent" icon={UserX} color="bg-rose-50 text-rose-700" />
        <HRStatCard title="On leave" value={counts.on_leave} description="Approved leave sample" icon={Users} color="bg-blue-50 text-blue-700" />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-5 py-4">Employee</th><th className="px-5 py-4">Department</th><th className="px-5 py-4">Check-in</th><th className="px-5 py-4">Check-out</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Action</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((item) => (
              <tr key={item.id}>
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">{item.staffName}</td>
                <td className="whitespace-nowrap px-5 py-4 text-slate-600">{item.department}</td>
                <td className="px-5 py-4 text-slate-600">{item.checkIn}</td>
                <td className="px-5 py-4 text-slate-600">{item.checkOut ?? "—"}</td>
                <td className="px-5 py-4"><AttendanceStatusBadge status={item.status} /></td>
                <td className="px-5 py-4"><button onClick={() => setMessage(`Demo attendance record ${item.id} selected.`)} className="font-semibold text-blue-700">Review</button></td>
              </tr>
            ))}
            {records.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-slate-500">No sample attendance records for this date.</td></tr>}
          </tbody>
        </table>
      </div>
      {message && <p role="status" className="mt-3 text-sm text-blue-700">{message}</p>}
    </div>
  );
}
