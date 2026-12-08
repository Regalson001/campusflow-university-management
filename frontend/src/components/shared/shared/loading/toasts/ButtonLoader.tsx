
import Spinner from "./Spinner";

interface ButtonLoaderProps {
  loading?: boolean;
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function ButtonLoader({
  loading = false,
  children,
  loadingText = "Processing...",
  className = "",
  onClick,
  disabled = false,
  type = "button",
}: ButtonLoaderProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {loading && <Spinner size="sm" color="text-current" />}
      {loading ? loadingText : children}
    </button>
  );
}
