import {
  CalendarCheck,
  CalendarDays,
  Clock3,
  TrendingUp,
} from "lucide-react";
import AttendanceStatCard from "../components/AttendanceStatCard";
import AttendanceSummary from "../components/AttendanceSummary";
import AttendanceTable from "../components/AttendanceTable";
import { demoAttendanceRecords } from "../attendance.data";
import { calculateAttendanceSummary } from "../attendance.utils";

export default function StudentAttendancePage() {
  const records = demoAttendanceRecords.filter(
    (record) => record.studentId === "CS/2026/001",
  );

  const summary = calculateAttendanceSummary(records);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-indigo-600">
          Student portal
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          My Attendance
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Monitor your class attendance, punctuality and participation.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AttendanceStatCard
          title="Attendance rate"
          value={`${summary.attendanceRate}%`}
          description="Based on countable sessions"
          icon={TrendingUp}
          iconClassName="bg-indigo-50 text-indigo-600"
        />
        <AttendanceStatCard
          title="Present"
          value={summary.present}
          description="Sessions attended"
          icon={CalendarCheck}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <AttendanceStatCard
          title="Absent"
          value={summary.absent}
          description="Sessions missed"
          icon={CalendarDays}
          iconClassName="bg-red-50 text-red-600"
        />
        <AttendanceStatCard
          title="Late arrivals"
          value={summary.late}
          description="Late check-ins recorded"
          icon={Clock3}
          iconClassName="bg-amber-50 text-amber-600"
        />
      </div>

      <AttendanceSummary summary={summary} />

      <AttendanceTable records={[...records].reverse()} />
    </div>
  );
}
