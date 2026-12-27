import { Inbox } from "lucide-react";

interface WelfareEmptyStateProps {
  title: string;
  description: string;
}

export default function WelfareEmptyState({
  title,
  description,
}: WelfareEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <Inbox size={30} className="mx-auto text-slate-400" />
      <h3 className="mt-4 font-semibold text-slate-800">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}
