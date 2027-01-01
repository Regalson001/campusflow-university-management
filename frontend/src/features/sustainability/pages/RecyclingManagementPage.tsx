
import { useState } from "react";
import { Recycle } from "lucide-react";
import { demoRecyclingRecords } from "../sustainability.data";
import type { RecyclingRecord } from "../sustainability.types";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import SustainabilityStatusBadge from "../components/SustainabilityStatusBadge";
import { formatSustainabilityDate } from "../sustainability.utils";

export default function RecyclingManagementPage() {
  const [records, setRecords] = useState(demoRecyclingRecords);
  const [material, setMaterial] = useState("");
  const [quantity, setQuantity] = useState("10");
  const [location, setLocation] = useState("");

  function addRecord() {
    const amount = Number(quantity);
    if (!material.trim() || !location.trim() || amount <= 0) return;

    const record: RecyclingRecord = {
      id: `REC-${Date.now()}`,
      material: material.trim(),
      location: location.trim(),
      quantityKg: amount,
      recyclingPartner: "Partner to be assigned",
      collectionDate: new Date().toISOString().slice(0, 10),
      status: "planned",
    };

    setRecords((current) => [record, ...current]);
    setMaterial("");
    setLocation("");
  }

  const total = records.reduce((sum, record) => sum + record.quantityKg, 0);

  return (
    <div>
      <SustainabilityPageHeader
        title="Recycling Management"
        description="Record recyclable materials, collection partners and recycling performance."
      />

      <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-500">Total recycling records</p>
        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          {total.toLocaleString()} kg
        </p>
      </div>

      <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
        <input
          value={material}
          onChange={(event) => setMaterial(event.target.value)}
          placeholder="Material type"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Collection location"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <input
          type="number"
          min="0.1"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
        />
        <button
          onClick={addRecord}
          className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Add recycling record
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800">
            <tr>
              <th className="px-5 py-4">Material</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Quantity</th>
              <th className="px-5 py-4">Partner</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-5 py-4 font-semibold">{record.material}</td>
                <td className="px-5 py-4">{record.location}</td>
                <td className="px-5 py-4">{record.quantityKg} kg</td>
                <td className="px-5 py-4">{record.recyclingPartner}</td>
                <td className="px-5 py-4">{formatSustainabilityDate(record.collectionDate)}</td>
                <td className="px-5 py-4">
                  <SustainabilityStatusBadge status={record.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        <Recycle size={13} className="mr-1 inline" />
        Partner names in the sample records are illustrative.
      </p>
    </div>
  );
}
