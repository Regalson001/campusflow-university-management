import { useState } from "react";
import { PackageCheck, ClipboardCheck } from "lucide-react";
import ProcurementPageHeader from "../components/ProcurementPageHeader";
import { demoGoodsReceived } from "../procurement.data";

export default function GoodsReceivedPage() {
  const [records, setRecords] = useState(demoGoodsReceived);

  function updateStatus(id: string, status: "accepted" | "rejected") {
    setRecords((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    );
  }

  const pending = records.filter((item) => item.status === "pending_inspection");

  return (
    <div>
      <ProcurementPageHeader
        title="Goods received notes"
        description="Inspect incoming sample deliveries and review goods received against purchase orders."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <PackageCheck className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Goods received records</p>
          <p className="mt-1 text-2xl font-bold">{records.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardCheck className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Awaiting inspection</p>
          <p className="mt-1 text-2xl font-bold">{pending.length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {records.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-indigo-600">{item.id}</p>
                <h2 className="mt-1 font-bold">{item.supplierName}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Purchase order: {item.purchaseOrderId}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize">
                {item.status.replaceAll("_", " ")}
              </span>
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <p><span className="text-slate-500">Received date:</span> {item.receivedDate}</p>
              <p><span className="text-slate-500">Received by:</span> {item.receivedBy}</p>
              <p><span className="text-slate-500">Items received:</span> {item.itemsReceived}</p>
            </div>

            {item.status === "pending_inspection" && (
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => updateStatus(item.id, "accepted")}
                  className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Demo accept
                </button>
                <button
                  onClick={() => updateStatus(item.id, "rejected")}
                  className="rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-700"
                >
                  Demo reject
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Inspection decisions are local demonstrations and do not update warehouse inventory.
      </p>
    </div>
  );
}
