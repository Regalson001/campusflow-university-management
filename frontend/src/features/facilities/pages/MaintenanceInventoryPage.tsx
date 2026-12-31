import { useMemo, useState } from "react";
import { Package, AlertTriangle, Search } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoMaintenanceInventory } from "../facilities.data";
import { formatKES } from "../facilities.utils";

export default function MaintenanceInventoryPage() {
  const [search, setSearch] = useState("");

  const items = useMemo(
    () =>
      demoMaintenanceInventory.filter((item) =>
        `${item.name} ${item.sku} ${item.category}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search],
  );

  const lowStock = demoMaintenanceInventory.filter(
    (item) => item.quantity <= item.minimumQuantity,
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Maintenance inventory"
        description="Track maintenance supplies, spare parts, stock levels and storage locations."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Inventory items</p>
          <p className="mt-1 text-2xl font-bold">{demoMaintenanceInventory.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <AlertTriangle className="text-rose-600" />
          <p className="mt-3 text-sm text-slate-500">Low-stock items</p>
          <p className="mt-1 text-2xl font-bold">{lowStock.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Total units in stock</p>
          <p className="mt-1 text-2xl font-bold">
            {demoMaintenanceInventory.reduce((total, item) => total + item.quantity, 0)}
          </p>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <strong>Stock attention:</strong> {lowStock.length} inventory items are at or below their minimum stock level.
        </div>
      )}

      <div className="relative mb-5">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search inventory..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Item", "SKU", "Category", "Quantity", "Minimum", "Unit cost", "Storage", "Stock status"].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => {
              const isLow = item.quantity <= item.minimumQuantity;

              return (
                <tr key={item.id}>
                  <td className="px-4 py-4 font-semibold">{item.name}</td>
                  <td className="px-4 py-4">{item.sku}</td>
                  <td className="px-4 py-4">{item.category}</td>
                  <td className="px-4 py-4">{item.quantity} {item.unit}</td>
                  <td className="px-4 py-4">{item.minimumQuantity}</td>
                  <td className="px-4 py-4">{formatKES(item.unitCost)}</td>
                  <td className="px-4 py-4">{item.storageLocation}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isLow ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}>
                      {isLow ? "Restock required" : "Sufficient"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!items.length && <p className="p-8 text-center text-sm text-slate-500">No inventory items found.</p>}
      </div>
    </div>
  );
}
