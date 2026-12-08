
export type ManagedFileStatus =
  | "pending"
  | "uploading"
  | "completed"
  | "failed";

export type ManagedFileCategory =
  | "image"
  | "document"
  | "spreadsheet"
  | "other";

export interface ManagedFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  category: ManagedFileCategory;
  status: ManagedFileStatus;
  progress: number;
  previewUrl?: string;
  error?: string;
}

export interface FileValidationOptions {
  maxFileSizeMB?: number;
  maxFiles?: number;
  acceptedTypes?: string[];
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export interface FileUploadOptions {
  maxFileSizeMB?: number;
  maxFiles?: number;
  acceptedTypes?: string[];
  multiple?: boolean;
}
