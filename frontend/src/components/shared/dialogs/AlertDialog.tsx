
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
} from "lucide-react";

import DialogOverlay from "./DialogOverlay";
import DialogHeader from "./DialogHeader";
import DialogFooter from "./DialogFooter";

interface AlertDialogProps {
  open: boolean;
  title: string;
  description: string;
  variant?: "success" | "error" | "warning" | "info";
  buttonText?: string;
  onClose: () => void;
}

export default function AlertDialog({
  open,
  title,
  description,
  variant = "info",
  buttonText = "Understood",
  onClose,
}: AlertDialogProps) {
  const icons = {
    success: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
    error: <AlertCircle className="h-6 w-6 text-rose-600" />,
    warning: <AlertTriangle className="h-6 w-6 text-amber-600" />,
    info: <Info className="h-6 w-6 text-blue-600" />,
  };

  const backgrounds = {
    success: "bg-emerald-50",
    error: "bg-rose-50",
    warning: "bg-amber-50",
    info: "bg-blue-50",
  };

  return (
    <DialogOverlay open={open} onClose={onClose}>
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-dialog-title"
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start gap-4 px-5 py-6">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${backgrounds[variant]}`}
          >
            {icons[variant]}
          </div>

          <div className="min-w-0 flex-1">
            <h2
              id="alert-dialog-title"
              className="text-lg font-bold text-slate-900"
            >
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {description}
            </p>
          </div>
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700 sm:w-auto"
          >
            {buttonText}
          </button>
        </DialogFooter>
      </section>
    </DialogOverlay>
  );
}
