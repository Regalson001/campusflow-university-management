
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ManagedFile,
  FileUploadOptions,
} from "./file.types";

import {
  createManagedFileId,
  getFileCategory,
  getDefaultAcceptedTypes,
  validateFile,
} from "./file.utils";

const DEFAULT_OPTIONS: Required<FileUploadOptions> = {
  maxFileSizeMB: 10,
  maxFiles: 5,
  acceptedTypes: getDefaultAcceptedTypes(),
  multiple: true,
};

export function useFileUpload(
  options: FileUploadOptions = {},
) {
  const settings = {
    ...DEFAULT_OPTIONS,
    ...options,
  };

  const [files, setFiles] = useState<ManagedFile[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setInterval>>>(
    new Map(),
  );

  const clearTimer = useCallback((id: string) => {
    const timer = timers.current.get(id);

    if (timer) {
      clearInterval(timer);
      timers.current.delete(id);
    }
  }, []);

  const addFiles = useCallback(
    (selectedFiles: FileList | File[]) => {
      const incoming = Array.from(selectedFiles);
      const newErrors: string[] = [];

      setFiles((currentFiles) => {
        const accepted: ManagedFile[] = [];

        for (const file of incoming) {
          const currentCount = currentFiles.length + accepted.length;

          if (currentCount >= settings.maxFiles) {
            newErrors.push(
              `Maximum of ${settings.maxFiles} files allowed.`,
            );
            break;
          }

          const validation = validateFile(file, {
            maxFileSizeMB: settings.maxFileSizeMB,
            acceptedTypes: settings.acceptedTypes,
          });

          if (!validation.valid) {
            newErrors.push(`${file.name}: ${validation.error}`);
            continue;
          }

          const previewUrl =
            file.type.startsWith("image/") ||
            file.type === "application/pdf"
              ? URL.createObjectURL(file)
              : undefined;

          accepted.push({
            id: createManagedFileId(),
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            category: getFileCategory(file),
            status: "pending",
            progress: 0,
            previewUrl,
          });
        }

        return [...currentFiles, ...accepted];
      });

      setErrors(newErrors);
    },
    [
      settings.maxFiles,
      settings.maxFileSizeMB,
      settings.acceptedTypes,
    ],
  );

  const removeFile = useCallback(
    (id: string) => {
      clearTimer(id);

      setFiles((currentFiles) => {
        const target = currentFiles.find((file) => file.id === id);

        if (target?.previewUrl) {
          URL.revokeObjectURL(target.previewUrl);
        }

        return currentFiles.filter((file) => file.id !== id);
      });
    },
    [clearTimer],
  );

  const clearFiles = useCallback(() => {
    timers.current.forEach((timer) => clearInterval(timer));
    timers.current.clear();

    setFiles((currentFiles) => {
      currentFiles.forEach((file) => {
        if (file.previewUrl) {
          URL.revokeObjectURL(file.previewUrl);
        }
      });

      return [];
    });

    setErrors([]);
  }, []);

  const simulateUpload = useCallback(
    (id: string) => {
      const target = files.find((file) => file.id === id);

      if (!target || target.status === "uploading") {
        return;
      }

      clearTimer(id);

      setFiles((currentFiles) =>
        currentFiles.map((file) =>
          file.id === id
            ? { ...file, status: "uploading", progress: 0, error: undefined }
            : file,
        ),
      );

      let progress = 0;

      const timer = setInterval(() => {
        progress = Math.min(progress + Math.floor(Math.random() * 16) + 8, 100);

        setFiles((currentFiles) =>
          currentFiles.map((file) =>
            file.id === id
              ? {
                  ...file,
                  progress,
                  status: progress >= 100 ? "completed" : "uploading",
                }
              : file,
          ),
        );

        if (progress >= 100) {
          clearTimer(id);
        }
      }, 350);

      timers.current.set(id, timer);
    },
    [files, clearTimer],
  );

  const simulateAllUploads = useCallback(() => {
    files
      .filter(
        (file) =>
          file.status === "pending" || file.status === "failed",
      )
      .forEach((file) => simulateUpload(file.id));
  }, [files, simulateUpload]);

  const retryUpload = useCallback(
    (id: string) => {
      simulateUpload(id);
    },
    [simulateUpload],
  );

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => clearInterval(timer));
      timers.current.clear();

      files.forEach((file) => {
        if (file.previewUrl) {
          URL.revokeObjectURL(file.previewUrl);
        }
      });
    };
  }, []);

  return {
    files,
    errors,
    addFiles,
    removeFile,
    clearFiles,
    simulateUpload,
    simulateAllUploads,
    retryUpload,
    clearErrors: () => setErrors([]),
    hasFiles: files.length > 0,
    completedCount: files.filter(
      (file) => file.status === "completed",
    ).length,
    uploadingCount: files.filter(
      (file) => file.status === "uploading",
    ).length,
  };
}
