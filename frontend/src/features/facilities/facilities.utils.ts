import type {
  CampusBuilding,
  MaintenanceRequest,
  MaintenanceStatus,
} from "./facilities.types";

export function formatFacilityDate(date: string): string {
  if (!date) return "Not specified";

  const parsed = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getBuildingById(
  buildings: CampusBuilding[],
  id: string,
): CampusBuilding | undefined {
  return buildings.find((building) => building.id === id);
}

export function filterMaintenanceRequests(
  requests: MaintenanceRequest[],
  search: string,
  status: string,
): MaintenanceRequest[] {
  const query = search.trim().toLowerCase();

  return requests.filter((request) => {
    const matchesSearch =
      !query ||
      request.title.toLowerCase().includes(query) ||
      request.buildingName.toLowerCase().includes(query) ||
      request.id.toLowerCase().includes(query);

    const matchesStatus = status === "all" || request.status === status;

    return matchesSearch && matchesStatus;
  });
}

export function getMaintenanceProgress(status: MaintenanceStatus): number {
  const progress: Record<MaintenanceStatus, number> = {
    submitted: 10,
    approved: 25,
    assigned: 40,
    in_progress: 70,
    on_hold: 55,
    completed: 100,
    rejected: 0,
  };

  return progress[status];
}

export function getBuildingAvailability(
  buildings: CampusBuilding[],
): number {
  if (!buildings.length) return 0;

  const operational = buildings.filter(
    (building) => building.status === "operational",
  ).length;

  return Math.round((operational / buildings.length) * 100);
}
