import { useMemo, useState } from "react";
import { Download, FileBarChart, Users, CalendarCheck } from "lucide-react";
import AttendanceStatCard from "../components/AttendanceStatCard";
import AttendanceTable from "../components/AttendanceTable";
import { demoAttendanceRecords } from "../attendance.data";
import { getAttendanceStatusCounts, exportAttendanceCsv } from "../attendance.utils";

export default function AttendanceReportsPage() {
  const [course, setCourse] = useState("all");

  const courses = [
    ...new Set(demoAttendanceRecords.map((record) => record.courseCode)),
  ];

  const records = useMemo(
    () =>
      course === "all"
        ? demoAttendanceRecords
        : demoAttendanceRecords.filter(
            (record) => record.courseCode === course,
          ),
    [course],
  );

  const counts = getAttendanceStatusCounts(records);
  const total = records.length;
  const attended = counts.present + counts.late;
  const rate = total
    ? Math.round((attended / total) * 100)
    : 0;

  const chartItems = [
    { label: "Present", value: counts.present, color: "bg-emerald-500" },
    { label: "Absent", value: counts.absent, color: "bg-red-500" },
    { label: "Late", value: counts.late, color: "bg-amber-500" },
    { label: "Excused", value: counts.excused, color: "bg-blue-500" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <FileBarChart size={18} />
            <span className="text-sm font-semibold">Academic analytics</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Attendance Reports
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review attendance patterns across the sample course records.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportAttendanceCsv(records, "campusflow-attendance-report.csv")
          }
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={16} />
          Export report
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <label className="text-xs font-semibold text-slate-500">
          Filter by course
        </label>
        <select
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          className="mt-2 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm sm:max-w-sm"
        >
          <option value="all">All courses</option>
          {courses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AttendanceStatCard
          title="Attendance records"
          value={total}
          description="Records in selected dataset"
          icon={Users}
        />
        <AttendanceStatCard
          title="Attended sessions"
          value={attended}
          description="Present and late records"
          icon={CalendarCheck}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <AttendanceStatCard
          title="Attendance rate"
          value={`${rate}%`}
          description="Present and late divided by all records"
          icon={FileBarChart}
          iconClassName="bg-violet-50 text-violet-600"
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">
          Attendance status distribution
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Breakdown of records in the selected dataset.
        </p>

        <div className="mt-6 space-y-5">
          {chartItems.map((item) => {
            const percentage = total
              ? Math.round((item.value / total) * 100)
              : 0;

            return (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {item.label}
                  </span>
                  <span className="text-slate-500">
                    {item.value} · {percentage}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <AttendanceTable records={records} showStudent />
    </div>
  );
}
