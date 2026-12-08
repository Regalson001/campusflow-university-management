
import { useState } from "react";
import {
  AlertTriangle,
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";

import DialogOverlay from "./DialogOverlay";
import DialogHeader from "./DialogHeader";
import DialogFooter from "./DialogFooter";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "primary" | "warning";
  onConfirm: () => void | Promise<void>;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [loading, setLoading] = useState(false);

  const styles = {
    danger: {
      icon: <ShieldAlert className="h-5 w-5" />,
      button: "bg-rose-600 hover:bg-rose-700",
      iconBackground: "bg-rose-50 text-rose-600",
    },
    warning: {
      icon: <AlertTriangle className="h-5 w-5" />,
      button: "bg-amber-600 hover:bg-amber-700",
      iconBackground: "bg-amber-50 text-amber-600",
    },
    primary: {
      icon: <AlertTriangle className="h-5 w-5" />,
      button: "bg-indigo-600 hover:bg-indigo-700",
      iconBackground: "bg-indigo-50 text-indigo-600",
    },
  };

  const style = styles[variant];

  async function handleConfirm() {
    setLoading(true);

    try {
      await onConfirm();
      onCancel();
    } finally {
      setLoading(false);
    }
  }

  return (
    <DialogOverlay
      open={open}
      onClose={onCancel}
      closeOnBackdrop={!loading}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-description"
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <DialogHeader
          title={title}
          description={description}
          icon={
            <span className={style.iconBackground}>
              {style.icon}
            </span>
          }
          onClose={loading ? undefined : onCancel}
        />

        <div className="px-5 py-4">
          <p
            id="confirm-dialog-description"
            className="text-sm leading-6 text-slate-600"
          >
            {description}
          </p>
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${style.button}`}
          >
            {loading && (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            )}
            {loading ? "Processing..." : confirmText}
          </button>
        </DialogFooter>
      </section>
    </DialogOverlay>
  );
}
