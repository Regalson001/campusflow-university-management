
import type {
  FeedbackVariant,
  ToastPosition,
} from "./feedback.types";

export function createToastId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function getToastDuration(duration?: number): number {
  if (duration === undefined) return 5000;
  if (duration <= 0) return 0;

  return Math.max(5000, duration);
}

export function getToastVariantClasses(
  variant: FeedbackVariant,
): string {
  const classes: Record<FeedbackVariant, string> = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-rose-200 bg-rose-50 text-rose-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    info: "border-blue-200 bg-blue-50 text-blue-800",
  };

  return classes[variant];
}

export function getToastPositionClasses(
  position: ToastPosition,
): string {
  const classes: Record<ToastPosition, string> = {
    "top-right": "right-4 top-4 items-end",
    "top-left": "left-4 top-4 items-start",
    "bottom-right": "bottom-4 right-4 items-end",
    "bottom-left": "bottom-4 left-4 items-start",
    "top-center": "left-1/2 top-4 -translate-x-1/2 items-center",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
  };

  return classes[position];
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;

  if (typeof error === "string") return error;

  return "Something went wrong. Please try again.";
}
