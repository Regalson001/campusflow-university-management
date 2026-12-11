import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  columns?: 2 | 3;
}

export default function DashboardGrid({
  children,
  columns = 2,
}: Props) {
  const gridClass =
    columns === 3
      ? "grid-cols-1 xl:grid-cols-3"
      : "grid-cols-1 xl:grid-cols-2";

  return (
    <div className={`grid ${gridClass} gap-5`}>
      {children}
    </div>
  );
}
