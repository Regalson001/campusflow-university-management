
import type { ReactNode } from "react";

interface DialogFooterProps {
  children: ReactNode;
  className?: string;
}

export default function DialogFooter({
  children,
  className = "",
}: DialogFooterProps) {
  return (
    <div
      className={`flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:justify-end ${className}`}
    >
      {children}
    </div>
  );
}
