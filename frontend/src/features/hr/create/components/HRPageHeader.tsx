import type { ReactNode } from "react";

interface HRPageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
  eyebrow?: string;
}

export default function HRPageHeader({
  title,
  description,
  action,
  eyebrow = "HUMAN RESOURCES",
}: HRPageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs font-bold tracking-[0.18em] text-indigo-600">
          {eyebrow}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
