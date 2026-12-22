export const TRANSPORT_STATUS_STYLES = {
  active: "bg-emerald-50 text-emerald-700",
  delayed: "bg-amber-50 text-amber-700",
  suspended: "bg-red-50 text-red-700",
  available: "bg-emerald-50 text-emerald-700",
  on_trip: "bg-blue-50 text-blue-700",
  maintenance: "bg-amber-50 text-amber-700",
  inactive: "bg-slate-100 text-slate-600",
  pending: "bg-amber-50 text-amber-700",
  expired: "bg-red-50 text-red-700",
};

export const TRANSPORT_NAVIGATION = {
  student: [
    { label: "Overview", path: "/student/transport" },
    { label: "Routes", path: "/student/transport/routes" },
    { label: "My Pass", path: "/student/transport/pass" },
    { label: "Schedule", path: "/student/transport/schedule" },
    { label: "Announcements", path: "/student/transport/announcements" },
  ],
  driver: [
    { label: "Dashboard", path: "/driver/dashboard" },
    { label: "My Trips", path: "/driver/trips" },
    { label: "Report Incident", path: "/driver/incidents" },
  ],
  admin: [
    { label: "Overview", path: "/admin/transport" },
    { label: "Routes", path: "/admin/transport/routes" },
    { label: "Fleet", path: "/admin/transport/fleet" },
    { label: "Drivers", path: "/admin/transport/drivers" },
    { label: "Schedules", path: "/admin/transport/schedules" },
    { label: "Passes", path: "/admin/transport/passes" },
    { label: "Reports", path: "/admin/transport/reports" },
  ],
};

export const TRANSPORT_FARE_CURRENCY = "KES";
