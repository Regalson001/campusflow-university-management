import type { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  action?: ReactNode;
  eyebrow?: string;
}

export default function ResearchPageHeader({
  title,
  description,
  action,
  eyebrow = "RESEARCH & INNOVATION",
}: Props) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          {eyebrow}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
