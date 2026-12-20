import { Wallet } from "lucide-react";
import { formatHRKES } from "../hr.utils";

interface Props {
  title: string;
  amount: number;
  description: string;
}

export default function PayrollSummaryCard({ title, amount, description }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div><p className="text-sm text-slate-500">{title}</p><p className="mt-2 text-2xl font-bold text-slate-900">{formatHRKES(amount)}</p></div>
        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Wallet size={21} /></div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{description}</p>
    </div>
  );
}
