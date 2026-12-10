import type { LucideIcon } from "lucide-react";

export type NavigationRole = "student" | "lecturer" | "admin";

export interface NavigationBadge {
  label: string;
  variant: "primary" | "success" | "warning" | "danger";
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: NavigationBadge;
  description?: string;
  children?: NavigationItem[];
  roles?: NavigationRole[];
  exact?: boolean;
  disabled?: boolean;
  external?: boolean;
}

export interface NavigationGroup {
  id: string;
  label: string;
  items: NavigationItem[];
}

export interface NavigationConfig {
  role: NavigationRole;
  title: string;
  groups: NavigationGroup[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface NavigationContextValue {
  mobileOpen: boolean;
  sidebarCollapsed: boolean;
  setMobileOpen: (open: boolean) => void;
  toggleMobile: () => void;
  toggleSidebar: () => void;
  closeNavigation: () => void;
}
