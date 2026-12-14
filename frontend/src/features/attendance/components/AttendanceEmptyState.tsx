import { CalendarX2 } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
}

export default function AttendanceEmptyState({
  title = "No attendance records found",
  description = "Try changing your filters or check again later.",
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="rounded-2xl bg-slate-100 p-4 text-slate-500">
        <CalendarX2 size={28} />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}
