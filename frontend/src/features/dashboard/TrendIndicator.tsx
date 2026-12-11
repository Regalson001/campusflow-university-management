import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

interface Props {
  value: number;
  suffix?: string;
  inverse?: boolean;
}

export default function TrendIndicator({
  value,
  suffix = "%",
  inverse = false,
}: Props) {
  const positive = inverse ? value < 0 : value > 0;
  const neutral = value === 0;

  const Icon = neutral
    ? Minus
    : value > 0
      ? ArrowUpRight
      : ArrowDownRight;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
        neutral
          ? "bg-slate-100 text-slate-600"
          : positive
            ? "bg-emerald-50 text-emerald-700"
            : "bg-red-50 text-red-700"
      }`}
    >
      <Icon size={14} />
      {Math.abs(value)}
      {suffix}
    </span>
  );
}
