
import { UserRound } from "lucide-react";
import { getInitials } from "@/features/shared/profile/profile.utils";

interface AvatarProps {
  firstName?: string;
  lastName?: string;
  src?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
};

export default function Avatar({
  firstName,
  lastName,
  src,
  size = "md",
  className = "",
}: AvatarProps) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 font-semibold text-indigo-700 ring-1 ring-indigo-200 ${sizes[size]} ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={`${firstName ?? ""} ${lastName ?? ""}`.trim() || "User avatar"}
          className="h-full w-full object-cover"
        />
      ) : firstName || lastName ? (
        getInitials(firstName, lastName)
      ) : (
        <UserRound className="h-1/2 w-1/2" />
      )}
    </div>
  );
}
