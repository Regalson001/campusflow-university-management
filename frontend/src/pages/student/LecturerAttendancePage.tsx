import { useMemo, useState } from "react";
import { ClipboardCheck, Users, CalendarClock, Activity } from "lucide-react";
import AttendanceStatCard from "../components/AttendanceStatCard";
import AttendanceTable from "../components/AttendanceTable";
import AttendanceFilters from "../components/AttendanceFilters";
import { demoAttendanceRecords, demoAttendanceSessions } from "../attendance.data";
import { filterAttendanceRecords } from "../attendance.utils";
import type { AttendanceFilterValues } from "../attendance.types";

export default function LecturerAttendancePage() {
  const [filters, setFilters] = useState<AttendanceFilterValues>({
    search: "",
    course: "all",
    status: "all",
    startDate: "",
    endDate: "",
  });

  const filteredRecords = useMemo(
    () => filterAttendanceRecords(demoAttendanceRecords, filters),
    [filters],
  );

  const totalStudents = demoAttendanceRecords.length;
  const presentCount = demoAttendanceRecords.filter(
    (record) => record.status === "present",
  ).length;

  const courses = [
    ...new Set(demoAttendanceRecords.map((record) => record.courseCode)),
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Lecturer workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Attendance Management
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review attendance activity and monitor your class registers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AttendanceStatCard
          title="Demo records"
          value={totalStudents}
          description="Records in this sample dataset"
          icon={ClipboardCheck}
        />
        <AttendanceStatCard
          title="Present records"
          value={presentCount}
          description="Marked present in the sample"
          icon={Users}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <AttendanceStatCard
          title="Scheduled sessions"
          value={demoAttendanceSessions.length}
          description="Sample class sessions"
          icon={CalendarClock}
          iconClassName="bg-blue-50 text-blue-600"
        />
        <AttendanceStatCard
          title="Attendance records"
          value={filteredRecords.length}
          description="Matching current filters"
          icon={Activity}
          iconClassName="bg-violet-50 text-violet-600"
        />
      </div>

      <AttendanceFilters
        filters={filters}
        courses={courses}
        onChange={setFilters}
      />

      <AttendanceTable records={filteredRecords} showStudent />
    </div>
  );
}
