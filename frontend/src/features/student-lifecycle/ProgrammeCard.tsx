import type { Programme } from "../student-lifecycle.types";

export default function ProgrammeCard({
  programme,
  onAllocate,
}: {
  programme: Programme;
  onAllocate?: (programme: Programme) => void;
}) {
  const percentage = Math.min(
    100,
    Math.round((programme.enrolled / programme.capacity) * 100),
  );

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">
            {programme.code}
          </span>
          <h3 className="mt-2 font-bold text-slate-900">{programme.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{programme.department}</p>
        </div>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
          {programme.durationYears} years
        </span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-500">Enrolment capacity</span>
          <span className="font-semibold text-slate-800">
            {programme.enrolled}/{programme.capacity}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <button
        onClick={() => onAllocate?.(programme)}
        className="mt-5 w-full rounded-xl border border-indigo-200 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
      >
        Allocate students
      </button>
    </article>
  );
}
