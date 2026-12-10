import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import type { BreadcrumbItem } from "@/features/shared/navigation";

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
}

export default function Breadcrumbs({
  items,
}: BreadcrumbsProps) {
  const location = useLocation();

  const breadcrumbs: BreadcrumbItem[] =
    items ??
    location.pathname
      .split("/")
      .filter(Boolean)
      .map((segment, index, segments) => ({
        label: segment
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase()),
        href:
          index < segments.length - 1
            ? `/${segments.slice(0, index + 1).join("/")}`
            : undefined,
      }));

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <li>
          <Link
            to="/"
            aria-label="Home"
            className="text-slate-400 transition hover:text-indigo-600"
          >
            <Home size={15} />
          </Link>
        </li>

        {breadcrumbs.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-2"
          >
            <ChevronRight
              size={14}
              className="text-slate-300"
            />

            {item.href ? (
              <Link
                to={item.href}
                className="text-slate-500 hover:text-indigo-600"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="font-semibold text-slate-800"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
