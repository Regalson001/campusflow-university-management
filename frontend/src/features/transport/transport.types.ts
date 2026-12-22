export type RouteStatus = "active" | "delayed" | "suspended";
export type VehicleStatus = "available" | "on_trip" | "maintenance" | "inactive";
export type PassStatus = "active" | "pending" | "expired";
export type IncidentSeverity = "low" | "medium" | "high" | "critical";

export interface TransportRoute {
  id: string;
  name: string;
  code: string;
  origin: string;
  destination: string;
  stops: string[];
  departureTimes: string[];
  arrivalTime: string;
  fare: number;
  status: RouteStatus;
  vehicleId: string;
  passengers: number;
  capacity: number;
  description: string;
}

export interface TransportVehicle {
  id: string;
  registration: string;
  model: string;
  type: "bus" | "minibus" | "van";
  capacity: number;
  status: VehicleStatus;
  driverId: string;
  mileage: number;
  nextService: string;
  routeId?: string;
}

export interface TransportDriver {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenceNumber: string;
  licenceExpiry: string;
  vehicleId?: string;
  status: "available" | "on_duty" | "off_duty";
  tripsCompleted: number;
}

export interface TransportPass {
  id: string;
  studentName: string;
  studentNumber: string;
  routeId: string;
  validFrom: string;
  validUntil: string;
  status: PassStatus;
  passType: "semester" | "monthly" | "weekly";
  amount: number;
}

export interface TransportTrip {
  id: string;
  routeId: string;
  vehicleId: string;
  driverId: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  passengers: number;
}

export interface TransportIncident {
  id: string;
  title: string;
  description: string;
  routeId?: string;
  vehicleId?: string;
  driverId?: string;
  reportedBy: string;
  reportedAt: string;
  severity: IncidentSeverity;
  status: "open" | "investigating" | "resolved";
}

export interface TransportAnnouncement {
  id: string;
  title: string;
  message: string;
  category: "service" | "schedule" | "safety" | "general";
  publishedAt: string;
  priority: "normal" | "important" | "urgent";
}
