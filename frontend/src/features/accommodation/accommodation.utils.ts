import type {
  Hostel,
  HostelRoom,
  MaintenancePriority,
  RoomStatus,
} from "./accommodation.types";

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatAccommodationDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getHostelOccupancy(hostel: Hostel): number {
  if (!hostel.capacity) return 0;
  return Math.round((hostel.occupied / hostel.capacity) * 100);
}

export function getRoomAvailability(room: HostelRoom): number {
  return Math.max(room.capacity - room.occupied, 0);
}

export function getRoomStatus(room: HostelRoom): RoomStatus {
  if (room.status === "maintenance") return "maintenance";
  if (room.occupied >= room.capacity) return "occupied";
  if (room.occupied > 0) return "available";
  return room.status;
}

export function getPriorityLabel(priority: MaintenancePriority): string {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

export function filterHostels(
  items: Hostel[],
  search: string,
  gender: string,
): Hostel[] {
  return items.filter((hostel) => {
    const matchesSearch =
      hostel.name.toLowerCase().includes(search.toLowerCase()) ||
      hostel.location.toLowerCase().includes(search.toLowerCase());

    const matchesGender = gender === "all" || hostel.gender === gender;

    return matchesSearch && matchesGender;
  });
}

export function exportAccommodationCSV(
  filename: string,
  rows: Array<Record<string, string | number>>,
): void {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) => `"${String(row[header] ?? "").replace(/"/g, '""')}"`)
        .join(","),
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
