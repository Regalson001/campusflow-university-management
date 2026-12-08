
import {
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  Download,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";

import type { ManagedFile } from "@/features/shared/file-management/file.types";
import {
  formatFileSize,
  getFileExtension,
} from "@/features/shared/file-management/file.utils";

import FileUploadProgress from "./FileUploadProgress";

interface FileListProps {
  files: ManagedFile[];
  onRemove: (id: string) => void;
  onRetry?: (id: string) => void;
  onUpload?: (id: string) => void;
}

export default function FileList({
  files,
  onRemove,
  onRetry,
  onUpload,
}: FileListProps) {
  if (files.length === 0) {
    return null;
  }

  function downloadFile(file: ManagedFile) {
    const url = URL.createObjectURL(file.file);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = file.name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            Selected files
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            {files.length} {files.length === 1 ? "file" : "files"} selected
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          {files.filter((file) => file.status === "completed").length} completed
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {files.map((managedFile) => {
          const Icon =
            managedFile.category === "image"
              ? FileImage
              : managedFile.category === "spreadsheet"
                ? FileSpreadsheet
                : managedFile.category === "document"
                  ? FileText
                  : File;

          return (
            <div
              key={managedFile.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-sm font-semibold text-slate-800"
                    title={managedFile.name}
                  >
                    {managedFile.name}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                    <span>{formatFileSize(managedFile.size)}</span>
                    <span>·</span>
                    <span>{getFileExtension(managedFile.name)}</span>
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-48">
                {managedFile.status === "pending" && (
                  <div className="flex items-center gap-2 text-xs text-amber-600">
                    <Clock3 className="h-4 w-4" />
                    Ready to upload
                  </div>
                )}

                {managedFile.status === "uploading" && (
                  <FileUploadProgress
                    progress={managedFile.progress}
                    status={managedFile.status}
                  />
                )}

                {managedFile.status === "completed" && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Completed
                  </div>
                )}

                {managedFile.status === "failed" && (
                  <div className="flex items-center gap-2 text-xs text-rose-600">
                    <AlertCircle className="h-4 w-4" />
                    {managedFile.error ?? "Upload failed"}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {managedFile.status === "pending" && onUpload && (
                  <button
                    type="button"
                    onClick={() => onUpload(managedFile.id)}
                    title="Upload file"
                    aria-label={`Upload ${managedFile.name}`}
                    className="rounded-lg p-2 text-indigo-600 transition hover:bg-indigo-50"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                )}

                {managedFile.status === "failed" && onRetry && (
                  <button
                    type="button"
                    onClick={() => onRetry(managedFile.id)}
                    title="Retry upload"
                    aria-label={`Retry ${managedFile.name}`}
                    className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => downloadFile(managedFile)}
                  title="Download original file"
                  aria-label={`Download ${managedFile.name}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600"
                >
                  <Download className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onRemove(managedFile.id)}
                  title="Remove file"
                  aria-label={`Remove ${managedFile.name}`}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
