import {
  BookOpen,
  CircleCheck,
  Clock3,
  CreditCard,
  Settings,
} from "lucide-react";
import type { ActivityItem } from "@/features/dashboard/dashboard.types";

const categoryIcons = {
  academic: BookOpen,
  finance: CreditCard,
  system: Settings,
  course: BookOpen,
};

interface Props {
  activities: ActivityItem[];
}

export default function ActivityFeed({ activities }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-bold text-slate-900">
          Recent Activity
        </h3>
        <Clock3 size={18} className="text-slate-400" />
      </div>

      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = categoryIcons[activity.category];

          return (
            <div key={activity.id} className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Icon size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {activity.title}
                  </p>

                  {activity.status === "success" && (
                    <CircleCheck
                      size={15}
                      className="text-emerald-600"
                    />
                  )}
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  {activity.description}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {activity.timestamp}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
