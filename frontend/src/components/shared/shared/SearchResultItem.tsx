
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { GlobalSearchResult } from "@/features/shared/search/search.types";

interface SearchResultItemProps {
  result: GlobalSearchResult;
  active?: boolean;
  onClick: () => void;
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  page: LayoutDashboard,
  student: GraduationCap,
  lecturer: Users,
  course: BookOpen,
  program: Building2,
  finance: Wallet,
  document: FileText,
  system: Settings,
};

export default function SearchResultItem({
  result,
  active = false,
  onClick,
}: SearchResultItemProps) {
  const Icon = CATEGORY_ICONS[result.category] ?? FileText;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
        active
          ? "bg-indigo-50 ring-1 ring-indigo-100"
          : "hover:bg-slate-50"
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          active
            ? "bg-indigo-600 text-white"
            : "bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-700"
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-slate-900">
          {result.title}
        </span>
        <span className="mt-1 block truncate text-xs text-slate-500">
          {result.description}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-2">
        <span className="hidden rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold capitalize text-slate-500 sm:inline">
          {result.category}
        </span>
        <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-indigo-600" />
      </span>
    </button>
  );
}
