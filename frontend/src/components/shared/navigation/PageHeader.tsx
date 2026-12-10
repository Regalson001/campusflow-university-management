import type { ReactNode } from "react";

import Breadcrumbs from "./Breadcrumbs";

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  breadcrumbs?: boolean;
  children?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  breadcrumbs = true,
  children,
}: PageHeaderProps) {
  return (
    <header className="space-y-4">
      {breadcrumbs && <Breadcrumbs />}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-indigo-600">
              {eyebrow}
            </p>
          )}

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {children}
    </header>
  );
}
