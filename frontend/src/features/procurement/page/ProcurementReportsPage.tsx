import { Download, FileBarChart, ShoppingCart, Package } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import {
  demoRequisitions,
  demoPurchaseOrders,
  demoWarehouseItems,
  demoSuppliers,
} from "../procurement.data";
import { formatProcurementKES } from "../procurement.utils";

export default function ProcurementReportsPage() {
  const totalRequisitions = demoRequisitions.reduce(
    (sum, item) => sum + item.estimatedAmount,
    0,
  );

  const totalOrders = demoPurchaseOrders.reduce(
    (sum, item) => sum + item.totalAmount,
    0,
  );

  function exportReport() {
    const headers = [
      "Reference",
      "Description",
      "Category",
      "Amount",
      "Status",
    ];

    const requisitions = demoRequisitions.map((item) => [
      item.id,
      item.title,
      item.department,
      item.estimatedAmount,
      item.status,
    ]);

    const orders = demoPurchaseOrders.map((item) => [
      item.id,
      item.supplierName,
      "Purchase order",
      item.totalAmount,
      item.status,
    ]);

    const escapeCell = (value: string | number) =>
      `"${String(value).replaceAll('"', '""')}"`;

    const csv = [headers, ...requisitions, ...orders]
      .map((row) => row.map(escapeCell).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "campusflow-procurement-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <ProcurementPageHeader
        title="Procurement reports"
        description="Review sample procurement performance and export a demonstration purchasing report."
        action={
          <button
            onClick={exportReport}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ShoppingCart className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Requisitions</p>
          <p className="mt-1 text-2xl font-bold">{demoRequisitions.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <FileBarChart className="text-blue-600" />
          <p className="mt-3 text-sm text-slate-500">Requisition value</p>
          <p className="mt-1 text-xl font-bold">{formatProcurementKES(totalRequisitions)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ShoppingCart className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Purchase order value</p>
          <p className="mt-1 text-xl font-bold">{formatProcurementKES(totalOrders)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Suppliers / stock records</p>
          <p className="mt-1 text-2xl font-bold">
            {demoSuppliers.length} / {demoWarehouseItems.length}
          </p>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-slate-900">Requisition expenditure overview</h2>
        <div className="mt-5 space-y-4">
          {demoRequisitions.map((item) => {
            const percentage = totalRequisitions
              ? (item.estimatedAmount / totalRequisitions) * 100
              : 0;

            return (
              <div key={item.id}>
                <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-medium text-slate-700">{item.title}</span>
                  <strong>{formatProcurementKES(item.estimatedAmount)}</strong>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <p className="mt-4 text-xs text-slate-400">
        This report is generated from fictional demonstration records, not official university accounts.
      </p>
    </div>
  );
}
