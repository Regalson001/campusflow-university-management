
import type { ReactNode } from "react";

export type FeedbackVariant =
  | "success"
  | "error"
  | "warning"
  | "info";

export type ToastPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center";

export interface ToastInput {
  title: string;
  message?: string;
  variant?: FeedbackVariant;
  duration?: number;
  dismissible?: boolean;
}

export interface ToastMessage extends ToastInput {
  id: string;
  createdAt: number;
}

export interface ConfirmDialogOptions {
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "primary" | "warning";
  onConfirm: () => void | Promise<void>;
}

export interface LoadingState {
  loading: boolean;
  error: string | null;
}

export interface FeedbackAction {
  label: string;
  onClick: () => void;
}

export interface FeedbackStateProps {
  title: string;
  description?: string;
  action?: FeedbackAction;
  icon?: ReactNode;
}
