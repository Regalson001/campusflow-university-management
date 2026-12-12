import { AlertCircle, Megaphone } from "lucide-react";
import type { Announcement } from "@/features/academics/academic.types";
import { formatAcademicDate } from "@/features/academics/academic.utils";

interface Props {
  announcement: Announcement;
}

const priorityStyles = {
  normal: "bg-slate-100 text-slate-600",
  important: "bg-amber-50 text-amber-700",
  urgent: "bg-red-50 text-red-700",
};

export default function AnnouncementCard({
  announcement,
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
          {announcement.priority === "urgent" ? (
            <AlertCircle size={20} />
          ) : (
            <Megaphone size={20} />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-slate-900">
              {announcement.title}
            </h3>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[announcement.priority]}`}
            >
              {announcement.priority}
            </span>
          </div>

          {announcement.courseCode && (
            <p className="mt-1 text-xs font-semibold text-blue-700">
              {announcement.courseCode}
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {announcement.message}
      </p>

      <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-400">
        <span>{announcement.author}</span>
        <span>{formatAcademicDate(announcement.publishedAt)}</span>
      </div>
    </article>
  );
}
