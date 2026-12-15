import type { GradeLetter } from "../examination.types";

interface Props {
  grade: GradeLetter;
}

const styles: Record<GradeLetter, string> = {
  A: "bg-emerald-50 text-emerald-700",
  B: "bg-blue-50 text-blue-700",
  C: "bg-indigo-50 text-indigo-700",
  D: "bg-amber-50 text-amber-700",
  E: "bg-orange-50 text-orange-700",
  F: "bg-red-50 text-red-700",
};

export default function GradeBadge({ grade }: Props) {
  return (
    <span
      className={`inline-flex min-w-9 items-center justify-center rounded-lg px-3 py-1.5 text-sm font-bold ${styles[grade]}`}
    >
      {grade}
    </span>
  );
}
