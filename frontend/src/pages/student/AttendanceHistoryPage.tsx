import { useMemo, useState } from "react";
import { History, Download } from "lucide-react";
import AttendanceFilters from "../components/AttendanceFilters";
import AttendanceTable from "../components/AttendanceTable";
import { demoAttendanceRecords } from "../attendance.data";
import { filterAttendanceRecords, exportAttendanceCsv } from "../attendance.utils";
import type { AttendanceFilterValues } from "../attendance.types";

export default function AttendanceHistoryPage() {
  const [filters, setFilters] = useState<AttendanceFilterValues>({
    search: "",
    course: "all",
    status: "all",
    startDate: "",
    endDate: "",
  });

  const records = demoAttendanceRecords.filter(
    (record) => record.studentId === "CS/2026/001",
  );

  const filteredRecords = useMemo(
    () => filterAttendanceRecords(records, filters),
    [records, filters],
  );

  const courses = [...new Set(records.map((record) => record.courseCode))];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <History size={18} />
            <span className="text-sm font-semibold">Attendance records</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Attendance History
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Search and review your previous class attendance records.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportAttendanceCsv(filteredRecords, "my-attendance-history.csv")}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Download size={16} />
          Download history
        </button>
      </div>

      <AttendanceFilters
        filters={filters}
        courses={courses}
        onChange={setFilters}
      />

      <AttendanceTable records={filteredRecords} />
    </div>
  );
}
