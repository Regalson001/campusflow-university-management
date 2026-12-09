
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ProfileErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ProfileErrorState({
  message = "We could not load your profile.",
  onRetry,
}: ProfileErrorStateProps) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
      <AlertTriangle className="mx-auto text-red-600" size={32} />
      <h2 className="mt-3 font-bold text-red-900">Unable to load profile</h2>
      <p className="mt-2 text-sm text-red-700">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          <RefreshCw size={15} />
          Try again
        </button>
      )}
    </div>
  );
}
