
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BookOpen,
  CreditCard,
  Megaphone,
  Settings,
  ShieldAlert,
  CheckCheck,
  Trash2,
  Filter,
  ArrowRight,
} from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import { useNotifications } from "@/context/NotificationContext";

import type {
  CampusNotification,
  NotificationType,
} from "@/features/shared/shared.types";

type FilterType = "all" | "unread" | "read";

const categoryIcons: Record<
  NotificationType,
  typeof Bell
> = {
  academic: BookOpen,
  finance: CreditCard,
  system: Settings,
  announcement: Megaphone,
  security: ShieldAlert,
};

export default function NotificationsPage() {
  const navigate = useNavigate();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearNotifications,
  } = useNotifications();

  const [filter, setFilter] = useState<FilterType>("all");

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      if (filter === "unread") return !item.read;
      if (filter === "read") return item.read;

      return true;
    });
  }, [notifications, filter]);

  function openNotification(item: CampusNotification) {
    markAsRead(item.id);

    if (item.actionUrl) {
      navigate(item.actionUrl);
    }
  }

  function formatDate(value: string) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Recently";

    return new Intl.DateTimeFormat("en-KE", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="blue" dot>
            Campus updates
          </Badge>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
            Notifications
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Stay informed about your academic activities and university updates.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<CheckCheck size={16} />}
            onClick={markAllAsRead}
          >
            Mark all read
          </Button>

          <Button
            variant="danger"
            size="sm"
            leftIcon={<Trash2 size={16} />}
            disabled={notifications.length === 0}
            onClick={() => {
              if (
                window.confirm(
                  "Are you sure you want to clear all notifications?",
                )
              ) {
                clearNotifications();
              }
            }}
          >
            Clear all
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-xs font-semibold text-slate-500">
            Total notifications
          </p>
          <p className="mt-3 text-3xl font-extrabold text-slate-950">
            {notifications.length}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-semibold text-slate-500">
            Unread notifications
          </p>
          <p className="mt-3 text-3xl font-extrabold text-indigo-600">
            {unreadCount}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-semibold text-slate-500">
            Read notifications
          </p>
          <p className="mt-3 text-3xl font-extrabold text-emerald-600">
            {notifications.length - unreadCount}
          </p>
        </Card>
      </div>

      <Card padding="none">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">
              Notification history
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Review and manage your university alerts.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as FilterType)
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
              aria-label="Filter notifications"
            >
              <option value="all">All notifications</option>
              <option value="unread">Unread only</option>
              <option value="read">Read only</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item) => {
              const Icon = categoryIcons[item.type];

              return (
                <div
                  key={item.id}
                  className={[
                    "flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start",
                    !item.read ? "bg-indigo-50/30" : "",
                  ].join(" ")}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>

                      {!item.read && (
                        <Badge tone="blue">New</Badge>
                      )}

                      <Badge
                        tone={
                          item.priority === "urgent" ||
                          item.priority === "high"
                            ? "red"
                            : "slate"
                        }
                      >
                        {item.priority}
                      </Badge>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.message}
                    </p>

                    <p className="mt-3 text-xs text-slate-400">
                      {formatDate(item.createdAt)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.actionUrl && (
                        <button
                          type="button"
                          onClick={() => openNotification(item)}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                        >
                          Open details
                          <ArrowRight size={13} />
                        </button>
                      )}

                      {!item.read && (
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                        >
                          Mark as read
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => removeNotification(item.id)}
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-5 py-16 text-center">
              <Bell
                size={32}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-bold text-slate-800">
                No notifications found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another filter or check back later.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
