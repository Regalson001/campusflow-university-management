export type HostelStatus = "available" | "full" | "maintenance";
export type RoomStatus = "available" | "occupied" | "reserved" | "maintenance";
export type ApplicationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "waitlisted";
export type MaintenancePriority = "low" | "medium" | "high" | "urgent";
export type MaintenanceStatus =
  | "open"
  | "in_progress"
  | "resolved"
  | "closed";

export interface Hostel {
  id: string;
  name: string;
  code: string;
  gender: "male" | "female" | "mixed";
  location: string;
  description: string;
  capacity: number;
  occupied: number;
  rooms: number;
  availableRooms: number;
  pricePerSemester: number;
  status: HostelStatus;
  facilities: string[];
  warden: string;
  contact: string;
}

export interface HostelRoom {
  id: string;
  hostelId: string;
  roomNumber: string;
  floor: number;
  roomType: "single" | "double" | "triple" | "quad";
  capacity: number;
  occupied: number;
  pricePerSemester: number;
  status: RoomStatus;
  occupants: string[];
}

export interface AccommodationApplication {
  id: string;
  studentId: string;
  studentName: string;
  programme: string;
  yearOfStudy: number;
  preferredHostel: string;
  preferredRoomType: string;
  semester: string;
  submittedAt: string;
  status: ApplicationStatus;
  notes?: string;
}

export interface RoomAllocation {
  id: string;
  studentId: string;
  studentName: string;
  hostelName: string;
  roomNumber: string;
  allocationDate: string;
  semester: string;
  status: "allocated" | "checked_in" | "checked_out";
}

export interface MaintenanceRequest {
  id: string;
  studentName: string;
  studentId: string;
  hostelName: string;
  roomNumber: string;
  title: string;
  description: string;
  category: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  submittedAt: string;
  assignedTo: string;
}

export interface VisitorLog {
  id: string;
  visitorName: string;
  studentName: string;
  studentId: string;
  hostelName: string;
  purpose: string;
  date: string;
  timeIn: string;
  timeOut?: string;
  status: "checked_in" | "checked_out";
}

export interface HostelAnnouncement {
  id: string;
  title: string;
  message: string;
  audience: string;
  author: string;
  publishedAt: string;
  priority: "normal" | "important" | "urgent";
}

export interface RoomTransferRequest {
  id: string;
  studentId: string;
  studentName: string;
  currentRoom: string;
  requestedHostel: string;
  reason: string;
  status: ApplicationStatus;
  submittedAt: string;
}
