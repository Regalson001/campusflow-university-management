
interface SkeletonProps {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

export default function Skeleton({
  className = "",
  rounded = "md",
}: SkeletonProps) {
  const radius = {
    sm: "rounded",
    md: "rounded-md",
    lg: "rounded-xl",
    full: "rounded-full",
  };

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200 ${radius[rounded]} ${className}`}
    />
  );
}
