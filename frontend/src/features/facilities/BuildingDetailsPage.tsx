import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Building2, MapPin, Users, Layers3 } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import FacilityStatusBadge from "../components/FacilityStatusBadge";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import { demoBuildings, demoMaintenanceRequests } from "../facilities.data";
import { formatFacilityDate } from "../facilities.utils";

export default function BuildingDetailsPage() {
  const { buildingId } = useParams();

  const building = demoBuildings.find((item) => item.id === buildingId);

  if (!building) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <Building2 className="mx-auto text-slate-400" size={35} />
        <h2 className="mt-4 font-bold text-slate-900">Building not found</h2>
        <p className="mt-2 text-sm text-slate-500">
          The requested building is not available in the current demo dataset.
        </p>
        <Link
          to="/admin/facilities/buildings"
          className="mt-5 inline-flex text-sm font-semibold text-indigo-600"
        >
          Return to buildings
        </Link>
      </div>
    );
  }

  const requests = demoMaintenanceRequests.filter(
    (request) => request.buildingId === building.id,
  );

  return (
    <div>
      <Link
        to="/admin/facilities/buildings"
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600"
      >
        <ArrowLeft size={16} /> Back to buildings
      </Link>

      <FacilitiesPageHeader
        eyebrow={`Building ${building.code}`}
        title={building.name}
        description={building.description}
      />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Building2 size={25} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Building information</h2>
              <p className="text-sm text-slate-500">Facility record overview</p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Operational status</p>
              <div className="mt-2">
                <FacilityStatusBadge status={building.status} />
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-400">Location</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <MapPin size={15} /> {building.location}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Capacity</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Users size={15} /> {building.capacity}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Floors</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Layers3 size={15} /> {building.floors}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Facility manager</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {building.manager}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Last inspection</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">
                {formatFacilityDate(building.lastInspection)}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-bold text-slate-900">Maintenance summary</h2>
          <p className="mt-1 text-sm text-slate-500">
            Requests associated with this building.
          </p>
          <p className="mt-5 text-3xl font-bold text-slate-900">
            {requests.length}
          </p>
          <p className="text-sm text-slate-500">Recorded requests</p>
        </section>
      </div>

      <section className="mt-7">
        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Building maintenance history
        </h2>
        {requests.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {requests.map((request) => (
              <MaintenanceRequestCard key={request.id} request={request} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
            No maintenance requests are recorded for this building.
          </div>
        )}
      </section>
    </div>
  );
}
