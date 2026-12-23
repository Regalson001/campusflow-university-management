import type {
  IncidentSeverity,
  SecurityIncident,
} from "./security.types";

export function formatSecurityDate(value: string): string {
  const date = new Date(value.replace(" ", "T"));

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getOpenIncidentCount(incidents: SecurityIncident[]): number {
  return incidents.filter(
    (incident) => incident.status !== "resolved" && incident.status !== "closed",
  ).length;
}

export function getCriticalIncidentCount(incidents: SecurityIncident[]): number {
  return incidents.filter(
    (incident) => incident.severity === "critical" && incident.status !== "resolved",
  ).length;
}

export function getSeverityPriority(severity: IncidentSeverity): number {
  const priorities: Record<IncidentSeverity, number> = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };

  return priorities[severity];
}

export function sortIncidentsBySeverity(
  incidents: SecurityIncident[],
): SecurityIncident[] {
  return [...incidents].sort(
    (a, b) => getSeverityPriority(b.severity) - getSeverityPriority(a.severity),
  );
}
