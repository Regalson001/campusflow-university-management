
import { useRef, useState } from "react";
import { Camera, ImagePlus, Trash2, UserRound } from "lucide-react";

interface AvatarUploadProps {
  value: string;
  onChange: (value: string) => void;
  name: string;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function AvatarUpload({
  value,
  onChange,
  name,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];
    setError("");

    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Choose a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Your image must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };

    reader.onerror = () => {
      setError("Unable to read this image. Please try another file.");
    };

    reader.readAsDataURL(file);
  }

  function removeImage() {
    onChange("");
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="relative">
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-indigo-50 shadow-lg ring-1 ring-slate-200">
          {value ? (
            <img
              src={value}
              alt={`${name} profile`}
              className="h-full w-full object-cover"
            />
          ) : (
            <UserRound className="h-12 w-12 text-indigo-300" />
          )}
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          aria-label="Choose profile picture"
          className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white shadow-md transition hover:bg-indigo-700"
        >
          <Camera className="h-4 w-4" />
        </button>
      </div>

      <div className="text-center sm:text-left">
        <h3 className="font-bold text-slate-900">Profile photograph</h3>
        <p className="mt-1 text-sm text-slate-500">
          Upload a clear photograph for your campus profile.
        </p>
        <p className="mt-1 text-xs text-slate-400">
          JPG, PNG or WebP · Maximum 2 MB
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
          >
            <ImagePlus className="h-4 w-4" />
            Choose image
          </button>

          {value && (
            <button
              type="button"
              onClick={removeImage}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
