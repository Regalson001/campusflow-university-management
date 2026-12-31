import { useMemo, useState } from "react";
import { Search, Package, Wrench } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import EquipmentStatusBadge from "../components/EquipmentStatusBadge";
import { demoEquipment } from "../facilities.data";
import { formatKES, formatFacilityDate } from "../facilities.utils";

export default function EquipmentRegisterPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const equipment = useMemo(
    () =>
      demoEquipment.filter((item) => {
        const query = search.toLowerCase();
        const matchesSearch =
          item.name.toLowerCase().includes(query) ||
          item.assetCode.toLowerCase().includes(query) ||
          item.buildingName.toLowerCase().includes(query);

        return matchesSearch && (status === "all" || item.status === status);
      }),
    [search, status],
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Facility equipment register"
        description="Maintain a central register of university equipment, asset identifiers, servicing dates and operational condition."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-indigo-600" />
          <p className="mt-3 text-sm text-slate-500">Registered assets</p>
          <p className="mt-1 text-2xl font-bold">{demoEquipment.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Wrench className="text-amber-600" />
          <p className="mt-3 text-sm text-slate-500">Under repair</p>
          <p className="mt-1 text-2xl font-bold">
            {demoEquipment.filter((item) => item.status === "under_repair").length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Package className="text-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">Operational assets</p>
          <p className="mt-1 text-2xl font-bold">
            {demoEquipment.filter((item) => item.status === "operational").length}
          </p>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search equipment or asset code..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        >
          <option value="all">All statuses</option>
          <option value="operational">Operational</option>
          <option value="under_repair">Under repair</option>
          <option value="out_of_service">Out of service</option>
          <option value="retired">Retired</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {["Asset", "Asset code", "Building", "Purchase cost", "Last service", "Next service", "Status"].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {equipment.map((item) => (
                <tr key={item.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.category}</p>
                  </td>
                  <td className="px-5 py-4">{item.assetCode}</td>
                  <td className="px-5 py-4">{item.buildingName}</td>
                  <td className="px-5 py-4">{formatKES(item.purchaseCost)}</td>
                  <td className="px-5 py-4">{formatFacilityDate(item.lastServiced)}</td>
                  <td className="px-5 py-4">{formatFacilityDate(item.nextService)}</td>
                  <td className="px-5 py-4"><EquipmentStatusBadge status={item.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!equipment.length && (
          <p className="p-8 text-center text-sm text-slate-500">No matching equipment found.</p>
        )}
      </div>
    </div>
  );
}
