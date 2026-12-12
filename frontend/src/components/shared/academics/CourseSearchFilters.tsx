import { Search, SlidersHorizontal } from "lucide-react";
import { DEPARTMENTS, SEMESTERS } from "@/features/academics/academic.constants";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  department: string;
  onDepartmentChange: (value: string) => void;
  semester: string;
  onSemesterChange: (value: string) => void;
}

export default function CourseSearchFilters({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  semester,
  onSemesterChange,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-3">
      <label className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search courses or lecturers..."
          className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </label>

      <label className="relative">
        <SlidersHorizontal
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <select
          value={department}
          onChange={(event) => onDepartmentChange(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All departments</option>
          {DEPARTMENTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <select
        value={semester}
        onChange={(event) => onSemesterChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
      >
        <option value="All">All semesters</option>
        {SEMESTERS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
