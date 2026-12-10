import type { NavigationGroup } from "@/features/shared/navigation";
import SidebarNavigationItem from "./SidebarNavigationItem";

interface SidebarNavigationProps {
  groups: NavigationGroup[];
  collapsed: boolean;
  onNavigate?: () => void;
}

export default function SidebarNavigation({
  groups,
  collapsed,
  onNavigate,
}: SidebarNavigationProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
    >
      {groups.map((group) => (
        <div key={group.id}>
          {!collapsed && (
            <h2 className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-500">
              {group.label}
            </h2>
          )}

          <div className="space-y-1">
            {group.items.map((item) => (
              <SidebarNavigationItem
                key={item.id}
                item={item}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}
