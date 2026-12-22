import type { TransportRoute, TransportVehicle } from "./transport.types";

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getOccupancyPercentage(
  passengers: number,
  capacity: number,
): number {
  if (capacity <= 0) return 0;
  return Math.min(100, Math.round((passengers / capacity) * 100));
}

export function getRouteById(
  routes: TransportRoute[],
  routeId: string,
): TransportRoute | undefined {
  return routes.find((route) => route.id === routeId);
}

export function getVehicleById(
  vehicles: TransportVehicle[],
  vehicleId: string,
): TransportVehicle | undefined {
  return vehicles.find((vehicle) => vehicle.id === vehicleId);
}

export function formatTransportDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
