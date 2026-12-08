
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface DialogHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  onClose?: () => void;
}

export default function DialogHeader({
  title,
  description,
  icon,
  onClose,
}: DialogHeaderProps) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-5">
      {icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          {icon}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-bold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
