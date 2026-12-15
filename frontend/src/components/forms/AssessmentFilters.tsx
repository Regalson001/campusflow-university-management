import { Search, RotateCcw } from "lucide-react";

interface Props {
  search: string;
  course: string;
  courses: string[];
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onReset: () => void;
}

export default function AssessmentFilters({
  search,
  course,
  courses,
  onSearchChange,
  onCourseChange,
  onReset,
}: Props) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_220px_auto]">
      <div className="relative">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by student or course..."
          className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
        />
      </div>

      <select
        value={course}
        onChange={(event) => onCourseChange(event.target.value)}
        className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
      >
        <option value="all">All courses</option>
        {courses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
      >
        <RotateCcw size={15} />
        Reset
      </button>
    </div>
  );
}
