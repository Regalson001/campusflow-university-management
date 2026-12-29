import { useState } from "react";
import { Clock, Users, CalendarCheck } from "lucide-react";
import { demoAttendance } from "../hr.data";
import HRPageHeader from "../components/HRPageHeader";

export default function StaffAttendancePage() {
  const [records, setRecords] = useState(demoAttendance);
  const [date, setDate] = useState("2026-12-28");

  const filtered = records.filter((item) => item.date === date);
  const present = filtered.filter((item) => item.status === "present").length;
  const late = filtered.filter((item) => item.status === "late").length;

  function updateStatus(id: string, status: typeof records[number]["status"]) {
    setRecords((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="Staff Attendance" description="Review staff attendance and daily working records." />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          [Users, "Recorded staff", filtered.length],
          [CalendarCheck, "Present", present],
          [Clock, "Late arrivals", late],
        ].map(([Icon, title, value]) => {
          const StatIcon = Icon as typeof Users;
          return (
            <div key={String(title)} className="rounded-2xl border bg-white p-5">
              <StatIcon className="text-indigo-600" />
              <p className="mt-3 text-sm text-slate-500">{String(title)}</p>
              <p className="mt-1 text-2xl font-bold">{String(value)}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border bg-white p-5">
        <label className="text-sm font-semibold text-slate-700">Attendance date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 block rounded-lg border p-3 text-sm" />

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3">Employee</th>
                <th className="p-3">Check in</th>
                <th className="p-3">Check out</th>
                <th className="p-3">Attendance status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="p-3 font-semibold">{item.staffName}</td>
                  <td className="p-3">{item.checkIn}</td>
                  <td className="p-3">{item.checkOut}</td>
                  <td className="p-3">
                    <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value as typeof item.status)} className="rounded-lg border p-2 text-xs capitalize">
                      <option value="present">Present</option>
                      <option value="late">Late</option>
                      <option value="absent">Absent</option>
                      <option value="remote">Remote</option>
                    </select>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No attendance records for this date.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
