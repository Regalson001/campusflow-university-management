
import { useState } from "react";
import { Plus } from "lucide-react";
import { demoWasteRecords } from "../sustainability.data";
import type { WasteCategory, WasteRecord } from "../sustainability.types";
import { WASTE_CATEGORY_LABELS } from "../sustainability.constants";
import { calculateWasteTotal } from "../sustainability.utils";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import WasteRecordCard from "../components/WasteRecordCard";

export default function WasteManagementPage() {
  const [records, setRecords] = useState(demoWasteRecords);
  const [category, setCategory] = useState<WasteCategory>("general");
  const [location, setLocation] = useState("");
  const [quantity, setQuantity] = useState("10");

  function addRecord() {
    const amount = Number(quantity);
    if (!location.trim() || !Number.isFinite(amount) || amount <= 0) return;

    const record: WasteRecord = {
      id: `WST-${Date.now()}`,
      category,
      location: location.trim(),
      quantityKg: amount,
      collectionDate: new Date().toISOString().slice(0, 10),
      collector: "Facilities Team",
      disposalMethod: "Pending assignment",
      status: "planned",
    };

    setRecords((current) => [record, ...current]);
    setLocation("");
    setQuantity("10");
  }

  return (
    <div>
      <SustainabilityPageHeader
        title="Waste Management"
        description="Register waste collection, monitor waste categories and coordinate responsible disposal."
      />

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-500">Total recorded waste</p>
        <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          {calculateWasteTotal(records).toLocaleString()} kg
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Includes planned and completed sample records.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 font-bold text-slate-900 dark:text-white">
          Register waste record
        </h2>
        <div className="grid gap-3 md:grid-cols-4">
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as WasteCategory)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          >
            {Object.entries(WASTE_CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Collection location"
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            placeholder="Weight in kg"
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
          />
          <button
            onClick={addRecord}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus size={16} /> Add record
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {records.map((record) => (
          <WasteRecordCard key={record.id} record={record} />
        ))}
      </div>
    </div>
  );
}
