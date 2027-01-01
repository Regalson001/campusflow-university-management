
import type {
  EmissionRecord,
  SustainabilityGoal,
  WasteRecord,
} from "./sustainability.types";

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSustainabilityDate(value: string): string {
  if (!value) return "Not scheduled";

  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function calculateWasteTotal(records: WasteRecord[]): number {
  return records.reduce((total, record) => total + record.quantityKg, 0);
}

export function calculateEmissions(records: EmissionRecord[]): number {
  return records.reduce(
    (total, record) =>
      total + record.activityAmount * record.emissionFactor,
    0,
  );
}

export function calculateGoalProgress(goal: SustainabilityGoal): number {
  if (goal.target === goal.baseline) return 100;

  const progress =
    ((goal.current - goal.baseline) / (goal.target - goal.baseline)) * 100;

  return Math.max(0, Math.min(100, Math.round(progress)));
}

export function getWasteByCategory(records: WasteRecord[]) {
  return records.reduce<Record<string, number>>((result, record) => {
    result[record.category] =
      (result[record.category] ?? 0) + record.quantityKg;
    return result;
  }, {});
}
