import { BookOpen, CheckCircle2, Clock3 } from "lucide-react";

interface Props {
  enrolled: number;
  pending: number;
  credits: number;
}

export default function EnrollmentSummary({
  enrolled,
  pending,
  credits,
}: Props) {
  const items = [
    {
      label: "Enrolled courses",
      value: enrolled,
      icon: BookOpen,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Pending requests",
      value: pending,
      icon: Clock3,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Registered credits",
      value: credits,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className={`rounded-xl p-3 ${item.color}`}>
                <Icon size={20} />
              </span>

              <span className="text-2xl font-bold text-slate-900">
                {item.value}
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
