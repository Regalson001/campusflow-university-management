import { CheckCircle2, Clock3, XCircle, ShieldCheck } from "lucide-react";
import type { StudentAttendanceSummary } from "../attendance.types";

interface Props {
  summary: StudentAttendanceSummary;
}

export default function AttendanceSummary({ summary }: Props) {
  const items = [
    {
      label: "Present",
      value: summary.present,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Absent",
      value: summary.absent,
      icon: XCircle,
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Late",
      value: summary.late,
      icon: Clock3,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Excused",
      value: summary.excused,
      icon: ShieldCheck,
      color: "text-blue-600 bg-blue-50",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-slate-900">
            Attendance breakdown
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your recorded class participation
          </p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-slate-900">
            {summary.attendanceRate}%
          </p>
          <p className="text-xs text-slate-500">Attendance rate</p>
        </div>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="flex h-full"
          style={{
            width: "100%",
          }}
        >
          <div
            className="bg-emerald-500"
            style={{
              width: `${
                summary.totalSessions
                  ? (summary.present / summary.totalSessions) * 100
                  : 0
              }%`,
            }}
          />
          <div
            className="bg-amber-400"
            style={{
              width: `${
                summary.totalSessions
                  ? (summary.late / summary.totalSessions) * 100
                  : 0
              }%`,
            }}
          />
          <div
            className="bg-red-400"
            style={{
              width: `${
                summary.totalSessions
                  ? (summary.absent / summary.totalSessions) * 100
                  : 0
              }%`,
            }}
          />
          <div
            className="bg-blue-400"
            style={{
              width: `${
                summary.totalSessions
                  ? (summary.excused / summary.totalSessions) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3">
            <div className={`rounded-xl p-2 ${color}`}>
              <Icon size={17} />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
