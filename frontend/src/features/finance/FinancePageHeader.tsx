import type { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  action?: ReactNode;
  eyebrow?: string;
}

export default function FinancePageHeader({
  title,
  description,
  action,
  eyebrow = "FINANCE & PAYMENTS",
}: Props) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
          {eyebrow}
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
