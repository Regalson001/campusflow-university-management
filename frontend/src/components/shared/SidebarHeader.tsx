import { GraduationCap, PanelLeftClose } from "lucide-react";

interface SidebarHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function SidebarHeader({
  collapsed,
  onToggle,
}: SidebarHeaderProps) {
  return (
    <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-950/30">
          <GraduationCap size={24} />
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              CampusFlow
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-indigo-300">
              University Platform
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onToggle}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="hidden rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:inline-flex"
      >
        <PanelLeftClose
          size={19}
          className={collapsed ? "rotate-180" : ""}
        />
      </button>
    </div>
  );
}
