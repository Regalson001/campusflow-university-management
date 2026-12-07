
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  BookOpen,
  CreditCard,
  Megaphone,
  Settings,
  ShieldAlert,
  Check,
  CheckCheck,
  Trash2,
  X,
  ArrowRight,
} from "lucide-react";

import { useNotifications } from "@/context/NotificationContext";
import type {
  CampusNotification,
  NotificationType,
} from "@/features/shared/shared.types";

const notificationIcons: Record<
  NotificationType,
  typeof Bell
> = {
  academic: BookOpen,
  finance: CreditCard,
  system: Settings,
  announcement: Megaphone,
  security: ShieldAlert,
};

const iconColors: Record<NotificationType, string> = {
  academic: "bg-indigo-50 text-indigo-600",
  finance: "bg-emerald-50 text-emerald-600",
  system: "bg-slate-100 text-slate-600",
  announcement: "bg-amber-50 text-amber-600",
  security: "bg-rose-50 text-rose-600",
};

function formatNotificationDate(date: string) {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

function NotificationItem({
  notification,
  onRead,
  onDelete,
  onNavigate,
}: {
  notification: CampusNotification;
  onRead: () => void;
  onDelete: () => void;
  onNavigate: () => void;
}) {
  const Icon = notificationIcons[notification.type];

  return (
    <div
      className={[
        "group relative flex gap-3 border-b border-slate-100 p-4",
        "transition hover:bg-slate-50",
        !notification.read ? "bg-indigo-50/30" : "bg-white",
      ].join(" ")}
    >
      <div
        className={[
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          iconColors[notification.type],
        ].join(" ")}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-bold text-slate-800">
            {notification.title}
          </p>

          {!notification.read && (
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-indigo-600" />
          )}
        </div>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {notification.message}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium text-slate-400">
            {formatNotificationDate(notification.createdAt)}
          </span>

          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:transition group-hover:opacity-100">
            {!notification.read && (
              <button
                type="button"
                onClick={onRead}
                title="Mark as read"
                aria-label="Mark notification as read"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-100 hover:text-indigo-700"
              >
                <Check size={15} />
              </button>
            )}

            {notification.actionUrl && (
              <button
                type="button"
                onClick={onNavigate}
                title="Open"
                aria-label="Open notification"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-100 hover:text-indigo-700"
              >
                <ArrowRight size={15} />
              </button>
            )}

            <button
              type="button"
              onClick={onDelete}
              title="Delete"
              aria-label="Delete notification"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-100 hover:text-rose-600"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification,
  } = useNotifications();

  const navigate = useNavigate();

  function handleNavigate(notification: CampusNotification) {
    markAsRead(notification.id);

    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }

    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={open}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
      >
        <Bell size={21} />

        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close notification dropdown"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <section className="absolute right-0 top-14 z-50 flex max-h-[min(620px,80vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Notifications
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {unreadCount} unread notification
                  {unreadCount !== 1 ? "s" : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <span className="text-xs font-semibold text-slate-500">
                Recent activity
              </span>

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  <CheckCheck size={14} />
                  Mark all read
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onRead={() => markAsRead(notification.id)}
                    onDelete={() =>
                      removeNotification(notification.id)
                    }
                    onNavigate={() =>
                      handleNavigate(notification)
                    }
                  />
                ))
              ) : (
                <div className="px-6 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <Bell size={25} />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-800">
                    All caught up!
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    You don't have any notifications right now.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 p-3">
              <button
                type="button"
                onClick={() => {
                  navigate("/notifications");
                  setOpen(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 py-3 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
              >
                View all notifications
                <ArrowRight size={14} />
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
