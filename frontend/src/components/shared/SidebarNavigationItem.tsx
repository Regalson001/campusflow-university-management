import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import type { NavigationItem } from "@/features/shared/navigation";
import NavigationBadge from "./NavigationBadge";

interface SidebarNavigationItemProps {
  item: NavigationItem;
  collapsed: boolean;
  onNavigate?: () => void;
}

export default function SidebarNavigationItem({
  item,
  collapsed,
  onNavigate,
}: SidebarNavigationItemProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.href}
      end={item.exact}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      aria-disabled={item.disabled}
      className={({ isActive }) => {
        const active = isActive;

        return [
          "group relative flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
          active
            ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/20"
            : "text-slate-400 hover:bg-white/[0.07] hover:text-white",
          item.disabled ? "pointer-events-none opacity-40" : "",
          collapsed ? "justify-center" : "",
        ].join(" ");
      }}
    >
      <Icon
        size={19}
        className="shrink-0 transition-transform group-hover:scale-105"
      />

      {!collapsed && (
        <>
          <span className="min-w-0 flex-1 truncate">
            {item.label}
          </span>

          {item.badge && (
            <NavigationBadge badge={item.badge} />
          )}

          {item.children?.length ? (
            <ChevronRight size={15} />
          ) : null}
        </>
      )}
    </NavLink>
  );
}
