
import { LoaderCircle } from "lucide-react";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  color?: string;
  label?: string;
}

export default function Spinner({
  size = "md",
  color = "text-indigo-600",
  label = "Loading",
}: SpinnerProps) {
  const sizes = {
    xs: "h-3 w-3",
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-9 w-9",
    xl: "h-12 w-12",
  };

  return (
    <span
      className="inline-flex items-center gap-2"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        className={`animate-spin ${sizes[size]} ${color}`}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
