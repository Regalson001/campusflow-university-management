
import {
  FileText,
  FileSpreadsheet,
  FileImage,
  File,
  ExternalLink,
} from "lucide-react";
import type { ManagedFile } from "@/features/shared/file-management/file.types";
import {
  formatFileSize,
  getFileExtension,
} from "@/features/shared/file-management/file.utils";

interface FilePreviewProps {
  managedFile: ManagedFile;
  onOpen?: (file: ManagedFile) => void;
}

export default function FilePreview({
  managedFile,
  onOpen,
}: FilePreviewProps) {
  const { file, previewUrl, category } = managedFile;

  const Icon =
    category === "image"
      ? FileImage
      : category === "spreadsheet"
        ? FileSpreadsheet
        : category === "document"
          ? FileText
          : File;

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-indigo-200 hover:shadow-sm">
      <div className="relative flex h-36 items-center justify-center overflow-hidden bg-slate-50">
        {category === "image" && previewUrl ? (
          <img
            src={previewUrl}
            alt={file.name}
            className="h-full w-full object-cover"
          />
        ) : file.type === "application/pdf" && previewUrl ? (
          <iframe
            src={previewUrl}
            title={`Preview of ${file.name}`}
            className="h-full w-full border-0 bg-white"
          />
        ) : (
          <div className="flex flex-col items-center">
            <Icon className="h-10 w-10 text-indigo-500" />
            <span className="mt-2 rounded-md bg-white px-2 py-1 text-[10px] font-bold text-slate-500 ring-1 ring-slate-200">
              {getFileExtension(file.name)}
            </span>
          </div>
        )}

        {onOpen && (
          <button
            type="button"
            onClick={() => onOpen(managedFile)}
            className="absolute right-2 top-2 rounded-lg bg-white/95 p-2 text-slate-600 opacity-0 shadow-sm transition hover:text-indigo-600 group-hover:opacity-100"
            aria-label={`Open ${file.name}`}
          >
            <ExternalLink className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="p-3">
        <p
          className="truncate text-xs font-bold text-slate-800"
          title={file.name}
        >
          {file.name}
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          {formatFileSize(file.size)}
        </p>
      </div>
    </div>
  );
}
