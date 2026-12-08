
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  ToastInput,
  ToastMessage,
} from "@/features/shared/ui-feedback/feedback.types";

import {
  createToastId,
  getToastDuration,
} from "@/features/shared/ui-feedback/feedback.utils";

interface ToastContextValue {
  toasts: ToastMessage[];
  toast: (input: ToastInput) => string;
  success: (title: string, message?: string) => string;
  error: (title: string, message?: string) => string;
  warning: (title: string, message?: string) => string;
  info: (title: string, message?: string) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(
  undefined,
);

export function ToastProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) =>
      current.filter((item) => item.id !== id),
    );
  }, []);

  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      const id = createToastId();

      const item: ToastMessage = {
        ...input,
        id,
        variant: input.variant ?? "info",
        duration: getToastDuration(input.duration),
        dismissible: input.dismissible ?? true,
        createdAt: Date.now(),
      };

      setToasts((current) => [...current, item].slice(-5));

      return id;
    },
    [],
  );

  const success = useCallback(
    (title: string, message?: string) =>
      toast({ title, message, variant: "success" }),
    [toast],
  );

  const error = useCallback(
    (title: string, message?: string) =>
      toast({ title, message, variant: "error" }),
    [toast],
  );

  const warning = useCallback(
    (title: string, message?: string) =>
      toast({ title, message, variant: "warning" }),
    [toast],
  );

  const info = useCallback(
    (title: string, message?: string) =>
      toast({ title, message, variant: "info" }),
    [toast],
  );

  const value = useMemo(
    () => ({
      toasts,
      toast,
      success,
      error,
      warning,
      info,
      dismiss,
      dismissAll,
    }),
    [
      toasts,
      toast,
      success,
      error,
      warning,
      info,
      dismiss,
      dismissAll,
    ],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside ToastProvider.",
    );
  }

  return context;
}
