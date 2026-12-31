import { useMemo, useState } from "react";
import { Package, Search, AlertTriangle } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import { demoWarehouseItems } from "../procurement.data";
import {
  formatProcurementKES,
  getStockStatus,
} from "../procurement.utils";

export default function WarehouseInventoryPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const items = useMemo(
    () =>
      demoWarehouseItems.filter((item) => {
        const status = getStockStatus(item.quantity, item.minimumQuantity);
        const matches =
          `${item.name} ${item.sku} ${item.warehouse}`
            .toLowerCase()
            .includes(search.toLowerCase());

        return matches && (filter === "all" || filter === status);
      }),
    [search, filter],
  );

  const stockValue = demoWarehouseItems.reduce(
    (sum, item) => sum + item.quantity * item.unitCost,
    0,
  );

  return (
    <div>
      <ProcurementPageHeader
        title="Warehouse inventory"
        description="Monitor university store stock levels, item values, warehouses and replenishment requirements."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Inventory records</p>
          <p className="mt-1 text-2xl font-bold">{demoWarehouseItems.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <AlertTriangle className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Low or empty stock</p>
          <p className="mt-1 text-2xl font-bold">
            {demoWarehouseItems.filter((item) => item.quantity <= item.minimumQuantity).length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Sample stock value</p>
          <p className="mt-1 text-xl font-bold">{formatProcurementKES(stockValue)}</p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by item, SKU or warehouse..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All stock statuses</option>
          <option value="in_stock">In stock</option>
          <option value="low_stock">Low stock</option>
          <option value="out_of_stock">Out of stock</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Item", "SKU", "Warehouse", "Quantity", "Minimum", "Unit cost", "Stock status"].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => {
              const status = getStockStatus(item.quantity, item.minimumQuantity);
              const styles = {
                in_stock: "bg-emerald-50 text-emerald-700",
                low_stock: "bg-amber-50 text-amber-700",
                out_of_stock: "bg-rose-50 text-rose-700",
              };

              return (
                <tr key={item.id}>
                  <td className="px-4 py-4">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.category}</p>
                  </td>
                  <td className="px-4 py-4">{item.sku}</td>
                  <td className="px-4 py-4">{item.warehouse}</td>
                  <td className="px-4 py-4">{item.quantity} {item.unit}</td>
                  <td className="px-4 py-4">{item.minimumQuantity}</td>
                  <td className="px-4 py-4">{formatProcurementKES(item.unitCost)}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
                      {status.replaceAll("_", " ")}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!items.length && (
          <p className="p-8 text-center text-sm text-slate-500">No matching stock records.</p>
        )}
      </div>
    </div>
  );
}
