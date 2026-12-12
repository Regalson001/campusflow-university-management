import { GRADE_SCALE } from "./academic.constants";
import type { StudentResult } from "./academic.types";

export function calculateGrade(marks: number) {
  const safeMarks = Math.max(0, Math.min(100, marks));

  return (
    GRADE_SCALE.find((item) => safeMarks >= item.minimum) ??
    GRADE_SCALE[GRADE_SCALE.length - 1]
  );
}

export function calculateGPA(results: StudentResult[]): number {
  const totalCredits = results.reduce(
    (sum, result) => sum + result.credits,
    0,
  );

  if (!totalCredits) return 0;

  const weightedPoints = results.reduce(
    (sum, result) =>
      sum + result.gradePoint * result.credits,
    0,
  );

  return Number((weightedPoints / totalCredits).toFixed(2));
}

export function formatAcademicDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function isPastDue(date: string): boolean {
  return new Date(`${date}T23:59:59`).getTime() < Date.now();
}

export function getCourseAvailability(
  enrolled: number,
  capacity: number,
): number {
  if (capacity <= 0) return 0;

  return Math.max(
    0,
    Math.min(100, Math.round((enrolled / capacity) * 100)),
  );
}
