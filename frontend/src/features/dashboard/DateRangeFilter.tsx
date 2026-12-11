import type { DateRange } from "@/features/dashboard/dashboard.types";

interface Props {
  value: DateRange;
  onChange: (value: DateRange) => void;
}

const options: { label: string; value: DateRange }[] = [
  { label: "7 days", value: "7days" },
  { label: "30 days", value: "30days" },
  { label: "90 days", value: "90days" },
  { label: "This year", value: "year" },
];

export default function DateRangeFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(event) =>
        onChange(event.target.value as DateRange)
      }
      aria-label="Select dashboard date range"
      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
