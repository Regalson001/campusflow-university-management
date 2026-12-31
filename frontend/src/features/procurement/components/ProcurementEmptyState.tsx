import { PackageSearch } from "lucide-react";

interface Props {
  title: string;
  description?: string;
}

export default function ProcurementEmptyState({
  title,
  description = "There are currently no records to display.",
}: Props) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <PackageSearch className="mx-auto text-slate-400" size={32} />
      <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}
