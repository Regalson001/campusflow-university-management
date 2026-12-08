
import type { ReactNode } from "react";
import Spinner from "./Spinner";

interface LoadingOverlayProps {
  loading: boolean;
  children: ReactNode;
  message?: string;
}

export default function LoadingOverlay({
  loading,
  children,
  message = "Processing your request...",
}: LoadingOverlayProps) {
  return (
    <div className="relative">
      {children}

      {loading && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-[2px]"
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col items-center gap-3 rounded-xl bg-white px-6 py-5 shadow-lg ring-1 ring-slate-100">
            <Spinner size="lg" />
            <p className="text-xs font-semibold text-slate-600">
              {message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
