import { BusFront, Gauge, Wrench } from "lucide-react";
import type { TransportVehicle } from "../transport.types";
import VehicleStatusBadge from "./VehicleStatusBadge";

export default function VehicleCard({ vehicle }: { vehicle: TransportVehicle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
          <BusFront size={24} />
        </div>
        <VehicleStatusBadge status={vehicle.status} />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">
        {vehicle.registration}
      </h3>
      <p className="text-sm text-slate-500">{vehicle.model}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-slate-500">Capacity</p>
          <p className="font-semibold text-slate-800">{vehicle.capacity} seats</p>
        </div>
        <div>
          <p className="text-slate-500">Type</p>
          <p className="font-semibold capitalize text-slate-800">{vehicle.type}</p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-slate-500"><Gauge size={14} /> Mileage</p>
          <p className="font-semibold text-slate-800">{vehicle.mileage.toLocaleString()} km</p>
        </div>
        <div>
          <p className="flex items-center gap-1 text-slate-500"><Wrench size={14} /> Next service</p>
          <p className="font-semibold text-slate-800">{vehicle.nextService}</p>
        </div>
      </div>
    </div>
  );
}
