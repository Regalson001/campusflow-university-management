
import { useState } from "react";
import { Plus } from "lucide-react";
import { demoEmissionRecords } from "../sustainability.data";
import type { EmissionRecord, EmissionScope } from "../sustainability.types";
import { EMISSION_SCOPE_LABELS } from "../sustainability.constants";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";
import EmissionsSummary from "../components/EmissionsSummary";

export default function CarbonEmissionsPage() {
  const [records, setRecords] = useState(demoEmissionRecords);
  const [source, setSource] = useState("");
  const [building, setBuilding] = useState("");
  const [scope, setScope] = useState<EmissionScope>("scope_2");
  const [amount, setAmount] = useState("100");
  const [factor, setFactor] = useState("0.4");

  function addRecord() {
    const activity = Number(amount);
    const emissionFactor = Number(factor);

    if (
      !source.trim() ||
      !building.trim() ||
      !Number.isFinite(activity) ||
      !Number.isFinite(emissionFactor) ||
      activity <= 0 ||
      emissionFactor < 0
    ) return;

    const record: EmissionRecord = {
      id: `EM-${Date.now()}`,
      source: source.trim(),
      building: building.trim(),
      scope,
      activityAmount: activity,
      activityUnit: "activity units",
      emissionFactor,
      factorUnit: "kg CO₂e per activity unit",
      period: "Current reporting period",
    };

    setRecords((current) => [record, ...current]);
    setSource("");
    setBuilding("");
  }

  return (
    <div>
      <SustainabilityPageHeader
        title="Carbon Emissions"
        description="Review sample Scope 1, Scope 2 and Scope 3 activity data and calculate estimated greenhouse gas emissions."
      />

      <EmissionsSummary records={records} />

      <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 font-bold text-slate-900 dark:text-white">
          Add emissions activity
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <input value={source} onChange={(event) => setSource(event.target.value)} placeholder="Emission source" className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <input value={building} onChange={(event) => setBuilding(event.target.value)} placeholder="Building or source location" className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <select value={scope} onChange={(event) => setScope(event.target.value as EmissionScope)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800">
            {Object.entries(EMISSION_SCOPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          <input type="number" min="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Activity quantity" className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <input type="number" min="0" step="0.001" value={factor} onChange={(event) => setFactor(event.target.value)} placeholder="Emission factor" className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800" />
          <button onClick={addRecord} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white">
            <Plus size={16} /> Add activity
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800">
            <tr>
              <th className="px-5 py-4">Source</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Scope</th>
              <th className="px-5 py-4">Activity</th>
              <th className="px-5 py-4">Factor</th>
              <th className="px-5 py-4">Estimated CO₂e</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-5 py-4 font-semibold">{record.source}</td>
                <td className="px-5 py-4">{record.building}</td>
                <td className="px-5 py-4">{record.scope.replace("_", " ")}</td>
                <td className="px-5 py-4">{record.activityAmount} {record.activityUnit}</td>
                <td className="px-5 py-4">{record.emissionFactor}</td>
                <td className="px-5 py-4 font-semibold">{(record.activityAmount * record.emissionFactor).toLocaleString()} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 rounded-xl bg-amber-50 p-4 text-xs text-amber-900">
        Emission factors are illustrative placeholders. Replace them with
        institution-approved, source-specific and time-appropriate factors
        before using the calculations for official reporting.
      </p>
    </div>
  );
}
