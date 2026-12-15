import { GRADE_SCALE } from "./examination.constants";

import type {
  AssessmentRecord,
  CourseGrade,
  GradeLetter,
  GradeStatus,
} from "./examination.types";

export function getGradeFromScore(score: number): {
  grade: GradeLetter;
  points: number;
} {
  const safeScore = Math.max(0, Math.min(100, score));

  const matched = GRADE_SCALE.find(
    (item) =>
      safeScore >= item.minScore &&
      safeScore <= item.maxScore,
  );

  return {
    grade: matched?.grade ?? "F",
    points: matched?.points ?? 0,
  };
}

export function calculateWeightedGpa(
  courses: CourseGrade[],
): number {
  const totalCredits = courses.reduce(
    (sum, course) => sum + course.creditHours,
    0,
  );

  if (!totalCredits) return 0;

  const weightedPoints = courses.reduce(
    (sum, course) =>
      sum + course.gradePoints * course.creditHours,
    0,
  );

  return Number((weightedPoints / totalCredits).toFixed(2));
}

export function calculateAverageScore(
  records: AssessmentRecord[],
): number {
  if (!records.length) return 0;

  const total = records.reduce(
    (sum, record) => sum + record.totalScore,
    0,
  );

  return Number((total / records.length).toFixed(1));
}

export function calculateAssessmentTotal(
  cat: number,
  assignment: number,
  practical: number,
  exam: number,
): number {
  const values = [cat, assignment, practical, exam];

  if (values.some((value) => !Number.isFinite(value))) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, values.reduce((sum, value) => sum + value, 0)),
  );
}

export function formatExamDate(date: string): string {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function formatExamTime(time: string): string {
  if (!time) return "—";

  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";

  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function getGradeStatusLabel(status: GradeStatus): string {
  const labels: Record<GradeStatus, string> = {
    draft: "Draft",
    submitted: "Submitted",
    approved: "Approved",
    published: "Published",
  };

  return labels[status];
}

export function exportGradesCsv(
  records: AssessmentRecord[],
  filename = "campusflow-results.csv",
): void {
  const headers = [
    "Student ID",
    "Student Name",
    "Course Code",
    "Course Name",
    "CAT",
    "Assignment",
    "Practical",
    "Exam",
    "Total",
    "Grade",
    "Grade Points",
    "Status",
  ];

  const rows = records.map((record) => [
    record.studentId,
    record.studentName,
    record.courseCode,
    record.courseName,
    record.catScore,
    record.assignmentScore,
    record.practicalScore,
    record.examScore,
    record.totalScore,
    record.grade,
    record.gradePoints,
    record.status,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}
