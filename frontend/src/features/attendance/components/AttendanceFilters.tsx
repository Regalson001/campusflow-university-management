import type { AttendanceFilterValues } from "../attendance.types";
import { Search, RotateCcw } from "lucide-react";

interface Props {
  filters: AttendanceFilterValues;
  courses: string[];
  onChange: (filters: AttendanceFilterValues) => void;
}

export default function AttendanceFilters({
  filters,
  courses,
  onChange,
}: Props) {
  const update = (key: keyof AttendanceFilterValues, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const reset = () => {
    onChange({
      search: "",
      course: "all",
      status: "all",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
        <div className="relative xl:col-span-2">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
            placeholder="Search student or course..."
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <select
          value={filters.course}
          onChange={(event) => update("course", event.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
        >
          <option value="all">All courses</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(event) => update("status", event.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
        >
          <option value="all">All statuses</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
          <option value="late">Late</option>
          <option value="excused">Excused</option>
        </select>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Reset filters
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-xs font-medium text-slate-500">
          From date
          <input
            type="date"
            value={filters.startDate}
            onChange={(event) => update("startDate", event.target.value)}
            className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700"
          />
        </label>
        <label className="text-xs font-medium text-slate-500">
          To date
          <input
            type="date"
            value={filters.endDate}
            onChange={(event) => update("endDate", event.target.value)}
            className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700"
          />
        </label>
      </div>
    </div>
  );
}
