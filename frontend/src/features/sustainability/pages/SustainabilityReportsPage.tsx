
import { Download, FileBarChart } from "lucide-react";
import {
  demoWasteRecords,
  demoRecyclingRecords,
  demoEmissionRecords,
  demoLandscapingRecords,
  demoCampaigns,
} from "../sustainability.data";
import { calculateWasteTotal, calculateEmissions } from "../sustainability.utils";
import SustainabilityPageHeader from "../components/SustainabilityPageHeader";

export default function SustainabilityReportsPage() {
  const reports = [
    ["Waste collected (kg)", calculateWasteTotal(demoWasteRecords)],
    ["Recycled material (kg)", demoRecyclingRecords.reduce((sum, item) => sum + item.quantityKg, 0)],
    ["Estimated emissions (kg CO₂e)", calculateEmissions(demoEmissionRecords)],
    ["Trees planted", demoLandscapingRecords.reduce((sum, item) => sum + item.treesPlanted, 0)],
    ["Campaigns recorded", demoCampaigns.length],
  ] as Array<[string, number]>;

  function exportCSV() {
    const csv = [
      ["Metric", "Value"],
      ...reports.map(([label, value]) => [label, String(value)]),
    ]
      .map((row) =>
        row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "campusflow-sustainability-report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <SustainabilityPageHeader
        title="Sustainability Reports"
        description="Review sample sustainability indicators and export a summary for further analysis."
        action={
          <button onClick={exportCSV} className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white">
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <FileBarChart size={22} className="text-emerald-600" />
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {value.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-400">Sample data</p>
          </div>
        ))}
      </div>

      <p className="mt-6 rounded-xl bg-amber-50 p-4 text-xs text-amber-900">
        This export contains demonstration records only. It is not an audited
        environmental, carbon or regulatory report.
      </p>
    </div>
  );
}
