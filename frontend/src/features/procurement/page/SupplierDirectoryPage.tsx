import { useMemo, useState } from "react";
import { Search, Building2 } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import SupplierCard from "../components/SupplierCard";
import ProcurementEmptyState from "../components/ProcurementEmptyState";
import { demoSuppliers } from "../procurement.data";

export default function SupplierDirectoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const suppliers = useMemo(
    () =>
      demoSuppliers.filter((supplier) => {
        const matches =
          `${supplier.name} ${supplier.category} ${supplier.location}`
            .toLowerCase()
            .includes(search.toLowerCase());

        return matches && (status === "all" || supplier.status === status);
      }),
    [search, status],
  );

  return (
    <div>
      <ProcurementPageHeader
        title="Supplier directory"
        description="View registered sample suppliers, service categories, contact details and supplier status."
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search suppliers..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All supplier statuses</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="suspended">Suspended</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
        <Building2 size={17} />
        {suppliers.length} supplier records
      </div>

      {suppliers.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {suppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      ) : (
        <ProcurementEmptyState title="No suppliers found" />
      )}
    </div>
  );
}
