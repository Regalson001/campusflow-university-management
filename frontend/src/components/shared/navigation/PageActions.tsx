import type { ReactNode } from "react";

interface PageActionsProps {
  children: ReactNode;
  className?: string;
}

export default function PageActions({
  children,
  className = "",
}: PageActionsProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 sm:gap-3 ${className}`}
    >
      {children}
    </div>
  );
}
