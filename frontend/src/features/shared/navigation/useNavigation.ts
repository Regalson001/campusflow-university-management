import { useCallback, useState } from "react";

export function useNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [sidebarCollapsed, setSidebarCollapsed] =
    useState(() => {
      try {
        return (
          localStorage.getItem(
            "campusflow_sidebar_collapsed_v1",
          ) === "true"
        );
      } catch {
        return false;
      }
    });

  const toggleMobile = useCallback(() => {
    setMobileOpen((current) => !current);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((current) => {
      const next = !current;

      try {
        localStorage.setItem(
          "campusflow_sidebar_collapsed_v1",
          String(next),
        );
      } catch {
        // Continue with in-memory navigation state.
      }

      return next;
    });
  }, []);

  const closeNavigation = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return {
    mobileOpen,
    sidebarCollapsed,
    setMobileOpen,
    toggleMobile,
    toggleSidebar,
    closeNavigation,
  };
}
