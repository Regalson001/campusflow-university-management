import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Package, CalendarClock } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import EquipmentStatusBadge from "../components/EquipmentStatusBadge";
import FacilityEmptyState from "../components/FacilityEmptyState";
import { demoEquipment } from "../facilities.data";
import { formatKES, formatFacilityDate } from "../facilities.utils";

export default function EquipmentDetailsPage() {
  const { equipmentId } = useParams();
  const item = demoEquipment.find((equipment) => equipment.id === equipmentId);

  if (!item) {
    return <FacilityEmptyState title="Equipment record not found" />;
  }

  return (
    <div>
      <Link
        to="/admin/facilities/equipment"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft size={16} /> Back to equipment register
      </Link>

      <FacilitiesPageHeader
        eyebrow={`Asset ${item.assetCode}`}
        title={item.name}
        description="Equipment profile and maintenance information."
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Package size={25} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Asset information</h2>
            <p className="text-sm text-slate-500">{item.category}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">Status</p>
            <div className="mt-2"><EquipmentStatusBadge status={item.status} /></div>
          </div>
          <div>
            <p className="text-xs text-slate-400">Building</p>
            <p className="mt-2 text-sm font-semibold">{item.buildingName}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Location</p>
            <p className="mt-2 text-sm font-semibold">{item.location}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Purchase date</p>
            <p className="mt-2 text-sm font-semibold">{formatFacilityDate(item.purchaseDate)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Purchase cost</p>
            <p className="mt-2 text-sm font-semibold">{formatKES(item.purchaseCost)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Assigned department</p>
            <p className="mt-2 text-sm font-semibold">{item.assignedDepartment}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <CalendarClock size={17} /> Service schedule
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <p className="text-sm text-slate-600">
              Last serviced: <strong>{formatFacilityDate(item.lastServiced)}</strong>
            </p>
            <p className="text-sm text-slate-600">
              Next service: <strong>{formatFacilityDate(item.nextService)}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
