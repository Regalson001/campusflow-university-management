
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
} from "lucide-react";

import type { FeedbackVariant } from "@/features/shared/ui-feedback/feedback.types";

interface InlineMessageProps {
  variant?: FeedbackVariant;
  title?: string;
  message: string;
}

export default function InlineMessage({
  variant = "info",
  title,
  message,
}: InlineMessageProps) {
  const styles = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-rose-200 bg-rose-50 text-rose-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    info: "border-blue-200 bg-blue-50 text-blue-800",
  };

  const icons = {
    success: <CheckCircle2 className="h-5 w-5" />,
    error: <AlertCircle className="h-5 w-5" />,
    warning: <AlertTriangle className="h-5 w-5" />,
    info: <Info className="h-5 w-5" />,
  };

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-xl border p-4 ${styles[variant]}`}
    >
      <span className="mt-0.5 shrink-0">
        {icons[variant]}
      </span>

      <div>
        {title && (
          <p className="text-sm font-bold">{title}</p>
        )}

        <p className="text-sm leading-6">{message}</p>
      </div>
    </div>
  );
}
