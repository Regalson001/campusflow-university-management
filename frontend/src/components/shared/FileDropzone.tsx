
import { useRef, useState } from "react";
import {
  UploadCloud,
  FilePlus2,
  ShieldCheck,
} from "lucide-react";

interface FileDropzoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  acceptedTypes?: string[];
  multiple?: boolean;
  disabled?: boolean;
  maxFileSizeMB?: number;
}

export default function FileDropzone({
  onFilesSelected,
  acceptedTypes = [],
  multiple = true,
  disabled = false,
  maxFileSizeMB = 10,
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const accept = acceptedTypes.join(",");

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);

    if (disabled || event.dataTransfer.files.length === 0) {
      return;
    }

    onFilesSelected(event.dataTransfer.files);
    event.dataTransfer.clearData();
  }

  return (
    <div
      onDragEnter={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();

        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setDragging(false);
        }
      }}
      onDrop={handleDrop}
      className={`relative rounded-2xl border-2 border-dashed px-5 py-10 text-center transition ${
        disabled
          ? "cursor-not-allowed border-slate-200 bg-slate-50 opacity-60"
          : dragging
            ? "border-indigo-500 bg-indigo-50"
            : "border-slate-300 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/40"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept || undefined}
        multiple={multiple}
        disabled={disabled}
        className="hidden"
        onChange={(event) => {
          if (event.target.files?.length) {
            onFilesSelected(event.target.files);
          }

          event.target.value = "";
        }}
      />

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        {dragging ? (
          <FilePlus2 className="h-7 w-7 text-indigo-600" />
        ) : (
          <UploadCloud className="h-7 w-7 text-indigo-600" />
        )}
      </div>

      <h3 className="mt-4 text-sm font-bold text-slate-800">
        {dragging ? "Drop your files here" : "Upload your documents"}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Drag and drop files here, or{" "}
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="font-bold text-indigo-600 underline-offset-4 hover:underline"
        >
          browse files
        </button>
      </p>

      <p className="mt-3 text-xs text-slate-400">
        Maximum file size: {maxFileSizeMB} MB per file
      </p>

      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
        Files are validated before processing
      </div>
    </div>
  );
}
