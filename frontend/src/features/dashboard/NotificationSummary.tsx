import { Bell, CheckCircle2, Info, AlertTriangle } from "lucide-react";

interface Props {
  unread: number;
  reminders: number;
  alerts: number;
}

export default function NotificationSummary({
  unread,
  reminders,
  alerts,
}: Props) {
  const items = [
    {
      label: "Unread notifications",
      value: unread,
      icon: Bell,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Upcoming reminders",
      value: reminders,
      icon: Info,
      color: "text-purple-600 bg-purple-50",
    },
    {
      label: "Important alerts",
      value: alerts,
      icon: AlertTriangle,
      color: "text-orange-600 bg-orange-50",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <CheckCircle2 size={18} className="text-emerald-600" />
        <h3 className="font-bold text-slate-900">
          Notifications Overview
        </h3>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className={`rounded-lg p-2 ${item.color}`}>
                  <Icon size={17} />
                </span>
                <span className="text-sm text-slate-600">
                  {item.label}
                </span>
              </div>

              <span className="font-bold text-slate-900">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
