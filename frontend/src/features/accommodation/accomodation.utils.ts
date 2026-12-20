import type {
  Hostel,
  HostelRoom,
  MaintenanceRequest,
} from "./accommodation.types";

export function formatAccommodationCurrency(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getOccupancyRate(hostel: Hostel): number {
  if (!hostel.capacity) return 0;
  return Math.round((hostel.occupied / hostel.capacity) * 100);
}

export function getAvailableBeds(hostel: Hostel): number {
  return Math.max(hostel.capacity - hostel.occupied, 0);
}

export function getAvailableRoomSpaces(room: HostelRoom): number {
  return Math.max(room.capacity - room.occupied, 0);
}

export function getRoomStatusLabel(status: HostelRoom["status"]): string {
  return status.replace("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getMaintenancePriorityLabel(
  priority: MaintenanceRequest["priority"],
): string {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

export function filterRooms(
  rooms: HostelRoom[],
  search: string,
  status: string,
): HostelRoom[] {
  const term = search.trim().toLowerCase();

  return rooms.filter((room) => {
    const matchesSearch =
      room.roomNumber.toLowerCase().includes(term) ||
      room.hostelId.toLowerCase().includes(term);

    return matchesSearch && (status === "all" || room.status === status);
  });
}

export function exportAccommodationCsv(
  rows: Array<Record<string, string | number>>,
  filename: string,
): void {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const escapeCell = (value: string | number) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const csv = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) =>
      headers.map((header) => escapeCell(row[header] ?? "")).join(","),
    ),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
