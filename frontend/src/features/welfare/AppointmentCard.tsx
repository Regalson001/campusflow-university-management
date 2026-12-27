import { CalendarDays, Clock3, MapPin } from "lucide-react";
import type { WelfareAppointment } from "../welfare.types";
import { formatWelfareDate } from "../welfare.utils";
import WelfareStatusBadge from "./WelfareStatusBadge";

interface AppointmentCardProps {
  appointment: WelfareAppointment;
}

export default function AppointmentCard({
  appointment,
}: AppointmentCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-indigo-600">
            {appointment.reference}
          </p>
          <h3 className="mt-2 font-bold text-slate-900">
            {appointment.service}
          </h3>
          <p className="mt-1 text-sm capitalize text-slate-500">
            {appointment.appointmentType.replaceAll("_", " ")}
          </p>
        </div>
        <WelfareStatusBadge status={appointment.status} />
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <CalendarDays size={16} className="text-indigo-500" />
          {formatWelfareDate(appointment.appointmentDate)}
        </p>
        <p className="flex items-center gap-2">
          <Clock3 size={16} className="text-indigo-500" />
          {appointment.appointmentTime}
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={16} className="text-indigo-500" />
          {appointment.location}
        </p>
      </div>
    </article>
  );
}
