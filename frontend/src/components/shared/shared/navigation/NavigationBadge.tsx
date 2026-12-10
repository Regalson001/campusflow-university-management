import type { NavigationBadge as BadgeType } from "@/features/shared/navigation";

interface NavigationBadgeProps {
  badge: BadgeType;
}

const variants = {
  primary: "bg-indigo-100 text-indigo-700",
  success: "bg-emerald-100 text-emerald-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-red-100 text-red-700",
};

export default function NavigationBadge({
  badge,
}: NavigationBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${variants[badge.variant]}`}
    >
      {badge.label}
    </span>
  );
}
