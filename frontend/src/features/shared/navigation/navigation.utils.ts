import type {
  NavigationConfig,
  NavigationItem,
  NavigationRole,
} from "./navigation.types";

export function getRoleBasePath(role: NavigationRole): string {
  const paths: Record<NavigationRole, string> = {
    student: "/student",
    lecturer: "/lecturer",
    admin: "/admin",
  };

  return paths[role];
}

export function isNavigationItemActive(
  pathname: string,
  item: NavigationItem,
): boolean {
  if (item.exact) {
    return pathname === item.href;
  }

  return (
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`)
  );
}

export function findActiveNavigationItem(
  groups: NavigationConfig["groups"],
  pathname: string,
): NavigationItem | undefined {
  const items = groups.flatMap((group) => group.items);

  return items.find((item) =>
    isNavigationItemActive(pathname, item),
  );
}

export function flattenNavigation(
  groups: NavigationConfig["groups"],
): NavigationItem[] {
  return groups.flatMap((group) =>
    group.items.flatMap((item) => [
      item,
      ...(item.children ?? []),
    ]),
  );
}

export function filterNavigation(
  groups: NavigationConfig["groups"],
  search: string,
): NavigationConfig["groups"] {
  const query = search.trim().toLowerCase();

  if (!query) return groups;

  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const matches =
          item.label.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query);

        const matchingChildren = item.children?.filter(
          (child) =>
            child.label.toLowerCase().includes(query),
        );

        return matches || Boolean(matchingChildren?.length);
      }),
    }))
    .filter((group) => group.items.length > 0);
}

export function getPageTitle(
  groups: NavigationConfig["groups"],
  pathname: string,
): string {
  const item = findActiveNavigationItem(groups, pathname);

  if (item) return item.label;

  const segments = pathname.split("/").filter(Boolean);

  const lastSegment = segments.at(-1) ?? "Dashboard";

  return lastSegment
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getNavigationRoleLabel(
  role: NavigationRole,
): string {
  const labels: Record<NavigationRole, string> = {
    student: "Student Portal",
    lecturer: "Lecturer Portal",
    admin: "Administration",
  };

  return labels[role];
}
