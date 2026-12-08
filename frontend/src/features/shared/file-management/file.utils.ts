
import type {
  FileValidationOptions,
  FileValidationResult,
  ManagedFileCategory,
} from "./file.types";

const DEFAULT_ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
  "text/csv",
];

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return "Unknown size";
  }

  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  const size = bytes / Math.pow(1024, index);

  return `${size.toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
}

export function getFileCategory(
  file: File,
): ManagedFileCategory {
  if (file.type.startsWith("image/")) {
    return "image";
  }

  if (
    file.type === "application/pdf" ||
    file.type.includes("word") ||
    file.type === "text/plain"
  ) {
    return "document";
  }

  if (
    file.type.includes("spreadsheet") ||
    file.type.includes("excel") ||
    file.type === "text/csv"
  ) {
    return "spreadsheet";
  }

  return "other";
}

export function getFileExtension(fileName: string): string {
  const lastDot = fileName.lastIndexOf(".");

  if (lastDot <= 0) return "FILE";

  return fileName
    .slice(lastDot + 1)
    .toUpperCase()
    .slice(0, 8);
}

export function validateFile(
  file: File,
  options: FileValidationOptions = {},
): FileValidationResult {
  const {
    maxFileSizeMB = 10,
    acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  } = options;

  const maxBytes = maxFileSizeMB * 1024 * 1024;

  if (file.size === 0) {
    return {
      valid: false,
      error: "This file is empty.",
    };
  }

  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File exceeds the ${maxFileSizeMB} MB size limit.`,
    };
  }

  if (
    acceptedTypes.length > 0 &&
    !acceptedTypes.includes(file.type)
  ) {
    return {
      valid: false,
      error: "This file type is not supported.",
    };
  }

  return { valid: true };
}

export function createManagedFileId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `file-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createSafeFileName(fileName: string): string {
  return fileName
    .normalize("NFKD")
    .replace(/[^\w.\- ]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 150);
}

export function isPreviewableFile(file: File): boolean {
  return (
    file.type === "application/pdf" ||
    file.type.startsWith("image/")
  );
}

export function getDefaultAcceptedTypes(): string[] {
  return [...DEFAULT_ACCEPTED_TYPES];
}
