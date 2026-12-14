import type { FeeItem } from "../finance.types";
import { formatCurrency } from "../finance.utils";

interface Props {
  items: FeeItem[];
  currency?: string;
}

export default function FeeBreakdown({
  items,
  currency = "KES",
}: Props) {
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-bold text-slate-900">
          Fee breakdown
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Itemised charges for the selected fee structure.
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 px-5 py-4"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {item.category}
                {!item.compulsory && " · Optional"}
              </p>
            </div>

            <p className="whitespace-nowrap text-sm font-semibold text-slate-900">
              {formatCurrency(item.amount, currency)}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between bg-slate-50 px-5 py-4">
        <span className="text-sm font-bold text-slate-900">
          Total fees
        </span>
        <span className="text-lg font-bold text-slate-950">
          {formatCurrency(total, currency)}
        </span>
      </div>
    </div>
  );
}
