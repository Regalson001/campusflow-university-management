
import { CheckCircle2, LoaderCircle, AlertCircle } from "lucide-react";
import type { ManagedFileStatus } from "@/features/shared/file-management/file.types";

interface FileUploadProgressProps {
  progress: number;
  status: ManagedFileStatus;
}

export default function FileUploadProgress({
  progress,
  status,
}: FileUploadProgressProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="flex items-center gap-2">
      <div className="h-2 min-w-20 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            status === "failed"
              ? "bg-rose-500"
              : status === "completed"
                ? "bg-emerald-500"
                : "bg-indigo-600"
          }`}
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      <span className="w-10 text-right text-[11px] font-semibold tabular-nums text-slate-500">
        {safeProgress}%
      </span>

      {status === "completed" && (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
      )}

      {status === "uploading" && (
        <LoaderCircle className="h-4 w-4 shrink-0 animate-spin text-indigo-600" />
      )}

      {status === "failed" && (
        <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
      )}
    </div>
  );
}
