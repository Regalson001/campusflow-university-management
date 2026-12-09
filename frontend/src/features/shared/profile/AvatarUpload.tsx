
import { useRef, useState } from "react";
import { Camera, Trash2 } from "lucide-react";
import { ALLOWED_AVATAR_TYPES, MAX_AVATAR_SIZE } from "@/features/shared/profile/profile.constants";
import Avatar from "./Avatar";

interface AvatarUploadProps {
  firstName: string;
  lastName: string;
  value: string;
  onChange: (value: string) => void;
}

export default function AvatarUpload({
  firstName,
  lastName,
  value,
  onChange,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function handleFile(file?: File) {
    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      setError("Choose a JPG, PNG, or WEBP image.");
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      setError("Image must be smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
        setError("");
      }
    };

    reader.onerror = () => setError("Unable to read this image.");
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="relative">
        <Avatar
          firstName={firstName}
          lastName={lastName}
          src={value}
          size="xl"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-0 right-0 rounded-full bg-indigo-600 p-2 text-white shadow hover:bg-indigo-700"
          aria-label="Upload profile photo"
        >
          <Camera size={16} />
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Upload photo
        </button>

        {value && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              setError("");
            }}
            className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
          >
            <Trash2 size={14} />
            Remove
          </button>
        )}
      </div>

      <p className="text-xs text-slate-500">
        JPG, PNG or WEBP. Maximum file size: 2 MB.
      </p>

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
