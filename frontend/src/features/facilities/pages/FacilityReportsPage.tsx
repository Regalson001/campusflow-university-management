import { useMemo, useState } from "react";
import { Download, FileBarChart, Building2, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import { demoBuildings, demoMaintenanceRequests, demoEquipment } from "../facilities.data";

export default function FacilityReportsPage() {
  const [reportType, setReportType] = useState("overview");

  const reportRows = useMemo(() => {
    if (reportType === "buildings") {
      return demoBuildings.map((item) => ({
        reference: item.code,
        name: item.name,
        category: item.category,
        status: item.status,
      }));
    }

    if (reportType === "equipment") {
      return demoEquipment.map((item) => ({
        reference: item.assetCode,
        name: item.name,
        category: item.category,
        status: item.status,
      }));
    }

    return demoMaintenanceRequests.map((item) => ({
      reference: item.id,
      name: item.title,
      category: item.category,
      status: item.status,
    }));
  }, [reportType]);

  function exportCSV() {
    const headers = ["Reference", "Name", "Category", "Status"];
    const rows = reportRows.map((item) => [
      item.reference,
      item.name,
      item.category,
      item.status,
    ]);

    const escapeCell = (value: string) =>
      `"${value.replaceAll('"', '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCell(String(cell))).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `facilities-${reportType}-report.csv`;
    anchor.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <FacilitiesPageHeader
        title="Facilities reports"
        description="Review facility, maintenance and equipment information and export the current demo dataset."
        action={
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Building2 className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Buildings</p>
          <p className="mt-1 text-2xl font-bold">{demoBuildings.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wrench className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Maintenance requests</p>
          <p className="mt-1 text-2xl font-bold">{demoMaintenanceRequests.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <FileBarChart className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Equipment records</p>
          <p className="mt-1 text-2xl font-bold">{demoEquipment.length}</p>
        </div>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Report category
        </label>
        <select
          value={reportType}
          onChange={(event) => setReportType(event.target.value)}
          className="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="overview">Maintenance requests</option>
          <option value="buildings">Building register</option>
          <option value="equipment">Equipment register</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {["Reference", "Name", "Category", "Status"].map((heading) => (
                <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {reportRows.map((row) => (
              <tr key={row.reference}>
                <td className="px-5 py-4 font-semibold">{row.reference}</td>
                <td className="px-5 py-4">{row.name}</td>
                <td className="px-5 py-4 capitalize">{row.category}</td>
                <td className="px-5 py-4 capitalize">{row.status.replaceAll("_", " ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
