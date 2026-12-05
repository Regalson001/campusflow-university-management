
import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Download,
  XCircle,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { attendanceRecords } from "@/features/student/student.data";

type AttendanceStatus = "All" | "Present" | "Absent" | "Late" | "Excused";

const statusTone = {
  Present: "green",
  Absent: "red",
  Late: "amber",
  Excused: "blue",
} as const;

export default function StudentAttendancePage() {
  const [filter, setFilter] = useState<AttendanceStatus>("All");

  const filteredRecords = useMemo(
    () =>
      attendanceRecords.filter(
        (record) => filter === "All" || record.status === filter,
      ),
    [filter],
  );

  const total = attendanceRecords.length;
  const present = attendanceRecords.filter(
    (record) => record.status === "Present",
  ).length;
  const late = attendanceRecords.filter(
    (record) => record.status === "Late",
  ).length;
  const absent = attendanceRecords.filter(
    (record) => record.status === "Absent",
  ).length;

  const attendanceRate =
    total > 0 ? Math.round(((present + late) / total) * 100) : 0;

  function exportCsv() {
    const header = ["Date", "Course Code", "Course", "Class Type", "Status"];

    const rows = filteredRecords.map((record) => [
      record.date,
      record.courseCode,
      record.courseTitle,
      record.classType,
      record.status,
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "campusflow-attendance.csv";
    anchor.click();

    URL.revokeObjectURL(url);
  }

  const metrics = [
    {
      label: "Attendance rate",
      value: `${attendanceRate}%`,
      icon: CalendarCheck,
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      label: "Present",
      value: String(present),
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Late",
      value: String(late),
      icon: Clock3,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Absent",
      value: String(absent),
      icon: XCircle,
      color: "text-rose-600 bg-rose-50",
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="blue">Academic records</Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Attendance
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review your class attendance history and participation.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.label}>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${metric.color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-2xl font-extrabold text-slate-950">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-slate-500">{metric.label}</p>
            </Card>
          );
        })}
      </div>

      <Card>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">Attendance history</h2>
            <p className="mt-1 text-xs text-slate-500">
              Review individual class records.
            </p>
          </div>

          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as AttendanceStatus)
            }
            className="min-h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-indigo-500"
            aria-label="Filter attendance status"
          >
            {["All", "Present", "Absent", "Late", "Excused"].map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "All statuses" : status}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Course</th>
                <th className="px-3 py-3">Class type</th>
                <th className="px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-slate-50 text-sm last:border-0"
                >
                  <td className="px-3 py-4 font-medium text-slate-700">
                    {new Date(`${record.date}T00:00:00`).toLocaleDateString(
                      "en-KE",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                  </td>
                  <td className="px-3 py-4">
                    <p className="font-semibold text-slate-800">
                      {record.courseCode}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {record.courseTitle}
                    </p>
                  </td>
                  <td className="px-3 py-4 text-slate-500">
                    {record.classType}
                  </td>
                  <td className="px-3 py-4">
                    <Badge tone={statusTone[record.status]}>
                      {record.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRecords.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-500">
              No attendance records match this filter.
            </p>
          )}
        </div>
      </Card>

      <p className="text-center text-xs text-slate-400">
        Attendance records and calculated rates are illustrative demo data.
        Official attendance must be confirmed against the university system.
      </p>
    </div>
  );
}
