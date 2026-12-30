import { CalendarCheck, ClipboardList } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import FacilityDataTable from "../components/FacilityDataTable";
import type { FacilityColumn } from "../components/FacilityDataTable";
import type { FacilityInspection } from "../facilities.types";
import { demoInspections } from "../facilities.data";
import { formatFacilityDate } from "../facilities.utils";

const columns: FacilityColumn<FacilityInspection>[] = [
  {
    key: "id",
    title: "Inspection ID",
    render: (item) => (
      <span className="font-semibold text-slate-800">{item.id}</span>
    ),
  },
  {
    key: "building",
    title: "Building",
    render: (item) => item.buildingName,
  },
  {
    key: "type",
    title: "Inspection type",
    render: (item) => item.inspectionType,
  },
  {
    key: "inspector",
    title: "Inspector",
    render: (item) => item.inspector,
  },
  {
    key: "date",
    title: "Scheduled date",
    render: (item) => formatFacilityDate(item.scheduledDate),
  },
  {
    key: "status",
    title: "Status",
    render: (item) => (
      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700">
        {item.status.replaceAll("_", " ")}
      </span>
    ),
  },
];

export default function FacilityInspectionsPage() {
  const scheduled = demoInspections.filter(
    (item) => item.status === "scheduled",
  ).length;

  return (
    <div>
      <FacilitiesPageHeader
        title="Facility inspections"
        description="Monitor planned building inspections, safety reviews and facility condition assessments."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <CalendarCheck className="text-indigo-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Scheduled inspections</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{scheduled}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ClipboardList className="text-emerald-600" size={22} />
          <p className="mt-3 text-sm text-slate-500">Total inspection records</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {demoInspections.length}
          </p>
        </div>
      </div>

      <FacilityDataTable
        columns={columns}
        rows={demoInspections}
        getRowKey={(item) => item.id}
        emptyMessage="No inspections have been scheduled."
      />

      <p className="mt-3 text-xs text-slate-400">
        Inspection records shown here are illustrative demo data, not official
        building safety certifications.
      </p>
    </div>
  );
}
