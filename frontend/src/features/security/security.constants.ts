export const INCIDENT_SEVERITY_STYLES = {export const INCIDENT_SEVERITY_STYLES = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
};

export const INCIDENT_STATUS_STYLES = {
  reported: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  investigating: "bg-amber-50 text-amber-700",
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

export const SECURITY_NAVIGATION = {
  student: [
    { label: "Security Overview", path: "/student/security" },
    { label: "Emergency Contacts", path: "/student/security/emergency-contacts" },
    { label: "Report Incident", path: "/student/security/report-incident" },
    { label: "Lost and Found", path: "/student/security/lost-and-found" },
  ],
  officer: [
    { label: "Dashboard", path: "/security/dashboard" },
    { label: "Incident Queue", path: "/security/incidents" },
    { label: "Patrol Management", path: "/security/patrols" },
    { label: "Visitor Verification", path: "/security/visitors" },
  ],
  admin: [
    { label: "Overview", path: "/admin/security" },
    { label: "Incidents", path: "/admin/security/incidents" },
    { label: "Officers", path: "/admin/security/officers" },
    { label: "Visitors", path: "/admin/security/visitors" },
    { label: "Access Control", path: "/admin/security/access-control" },
    { label: "Emergency Alerts", path: "/admin/security/emergency-alerts" },
    { label: "Lost and Found", path: "/admin/security/lost-and-found" },
    { label: "Reports", path: "/admin/security/reports" },
  ],
};

export const SECURITY_EMERGENCY_NOTICE =
  "If there is immediate danger, contact the appropriate local emergency service or campus security directly. Do not rely on this demonstration application to dispatch assistance.";
  low: "bg-slate-100 text-slate-700",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
};

export const INCIDENT_STATUS_STYLES = {
  reported: "bg-blue-50 text-blue-700",
  assigned: "bg-violet-50 text-violet-700",
  investigating: "bg-amber-50 text-amber-700",
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

export const SECURITY_NAVIGATION = {
  student: [
    { label: "Security Overview", path: "/student/security" },
    { label: "Emergency Contacts", path: "/student/security/emergency-contacts" },
    { label: "Report Incident", path: "/student/security/report-incident" },
    { label: "Lost and Found", path: "/student/security/lost-and-found" },
  ],
  officer: [
    { label: "Dashboard", path: "/security/dashboard" },
    { label: "Incident Queue", path: "/security/incidents" },
    { label: "Patrol Management", path: "/security/patrols" },
    { label: "Visitor Verification", path: "/security/visitors" },
  ],
  admin: [
    { label: "Overview", path: "/admin/security" },
    { label: "Incidents", path: "/admin/security/incidents" },
    { label: "Officers", path: "/admin/security/officers" },
    { label: "Visitors", path: "/admin/security/visitors" },
    { label: "Access Control", path: "/admin/security/access-control" },
    { label: "Emergency Alerts", path: "/admin/security/emergency-alerts" },
    { label: "Lost and Found", path: "/admin/security/lost-and-found" },
    { label: "Reports", path: "/admin/security/reports" },
  ],
};

export const SECURITY_EMERGENCY_NOTICE =
  "If there is immediate danger, contact the appropriate local emergency service or campus security directly. Do not rely on this demonstration application to dispatch assistance."; 
