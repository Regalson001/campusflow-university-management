
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { CampusNotification } from "@/features/shared/shared.types";

import { initialNotifications } from "@/features/shared/notifications.data";

interface NotificationContextValue {
  notifications: CampusNotification[];
  unreadCount: number;

  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
  addNotification: (
    notification: Omit<CampusNotification, "id">,
  ) => void;
}

const NotificationContext =
  createContext<NotificationContextValue | undefined>(undefined);

const STORAGE_KEY = "campusflow_notifications";

function readNotifications(): CampusNotification[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return initialNotifications;

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return initialNotifications;

    return parsed as CampusNotification[];
  } catch {
    return initialNotifications;
  }
}

export function NotificationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [notifications, setNotifications] =
    useState<CampusNotification[]>(readNotifications);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(notifications),
    );
  }, [notifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications],
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((current) =>
      current.map((item) => ({
        ...item,
        read: true,
      })),
    );
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications((current) =>
      current.filter((item) => item.id !== id),
    );
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const addNotification = useCallback(
    (notification: Omit<CampusNotification, "id">) => {
      const newNotification: CampusNotification = {
        ...notification,
        id: crypto.randomUUID(),
      };

      setNotifications((current) => [
        newNotification,
        ...current,
      ]);
    },
    [],
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      removeNotification,
      clearNotifications,
      addNotification,
    }),
    [
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      removeNotification,
      clearNotifications,
      addNotification,
    ],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider",
    );
  }

  return context;
}
