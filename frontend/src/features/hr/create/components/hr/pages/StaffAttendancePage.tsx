import { useMemo, useState } from "react";
import { Clock, Download, Users } from "lucide-react";
import HRPageHeader from "../components/HRPageHeader";
import HRStatCard from "../components/HRStatCard";
import HRStatusBadge from "../components/HRStatusBadge";
import { demoAttendance } from "../hr.data";

export default function StaffAttendancePage() {
  const [records, setRecords] = useState(demoAttendance);
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () => records.filter((r) => filter === "all" || r.status === filter),
    [records, filter],
  );

  function markPresent(id: string) {
    setRecords((current) => current.map((r) =>
      r.id === id
        ? { ...r, status: "present", checkIn: r.checkIn ?? "08:00" }
        : r,
    ));
  }

  function exportCSV() {
    const csv = [
      "Employee,Department,Date,Check In,Check Out,Status",
      ...visible.map((r) =>
        [r.staffName, r.department, r.date, r.checkIn ?? "", r.checkOut ?? "", r.status]
          .map((v) => `"${v}"`).join(","),
      ),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "staff-attendance.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <HRPageHeader
        title="Staff attendance"
        description="Monitor daily attendance, check-in records and staff availability."
        action={<button onClick={exportCSV} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"><Download size={16} /> Export CSV</button>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <HRStatCard label="Present" value={records.filter((r) => r.status === "present").length} detail="Recorded as present" icon={Users} tone="emerald" />
        <HRStatCard label="Late" value={records.filter((r) => r.status === "late").length} detail="Late check-ins" icon={Clock} tone="amber" />
        <HRStatCard label="On leave" value={records.filter((r) => r.status === "on_leave").length} detail="Approved leave demo records" icon={Users} tone="blue" />
      </div>
      <div className="mb-4 flex justify-end">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
          <option value="all">All attendance</option>
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="absent">Absent</option>
          <option value="on_leave">On leave</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Employee</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Check in</th>
              <th className="px-5 py-4">Check out</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((record) => (
              <tr key={record.id}>
                <td className="px-5 py-4 font-semibold text-slate-800">{record.staffName}</td>
                <td className="px-5 py-4 text-slate-500">{record.department}</td>
                <td className="px-5 py-4 text-slate-600">{record.checkIn ?? "—"}</td>
                <td className="px-5 py-4 text-slate-600">{record.checkOut ?? "—"}</td>
                <td className="px-5 py-4"><HRStatusBadge status={record.status} /></td>
                <td className="px-5 py-4">
                  <button disabled={record.status === "present"} onClick={() => markPresent(record.id)} className="text-xs font-semibold text-indigo-600 disabled:text-slate-400">Mark present</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">Attendance changes are temporary demo state. Do not use this page as an official timekeeping record.</p>
    </div>
  );
}
