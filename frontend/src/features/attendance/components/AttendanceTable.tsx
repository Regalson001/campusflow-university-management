import { Download } from "lucide-react";
import type { AttendanceRecord } from "../attendance.types";
import {
  exportAttendanceCsv,
  formatAttendanceDate,
  formatTime,
} from "../attendance.utils";
import AttendanceStatusBadge from "./AttendanceStatusBadge";
import AttendanceEmptyState from "./AttendanceEmptyState";

interface Props {
  records: AttendanceRecord[];
  showStudent?: boolean;
}

export default function AttendanceTable({
  records,
  showStudent = false,
}: Props) {
  if (!records.length) {
    return <AttendanceEmptyState />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="font-semibold text-slate-900">
            Attendance records
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {records.length} record(s) displayed
          </p>
        </div>
        <button
          type="button"
          onClick={() => exportAttendanceCsv(records)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {showStudent && <th className="px-5 py-3">Student</th>}
              <th className="px-5 py-3">Course</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Check-in</th>
              <th className="px-5 py-3">Class type</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Lecturer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((record) => (
              <tr key={record.id} className="hover:bg-slate-50/70">
                {showStudent && (
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">
                      {record.studentName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {record.studentId}
                    </p>
                  </td>
                )}
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {record.courseCode}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {record.courseName}
                  </p>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {formatAttendanceDate(record.date)}
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {record.checkInTime
                    ? formatTime(record.checkInTime)
                    : "—"}
                </td>
                <td className="px-5 py-4 capitalize text-slate-600">
                  {record.mode}
                </td>
                <td className="px-5 py-4">
                  <AttendanceStatusBadge status={record.status} />
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {record.lecturerName}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
