import { useState } from "react";
import { CalendarPlus, Send } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import AppointmentCard from "../components/AppointmentCard";
import { demoAppointments } from "../welfare.data";
import { createReference } from "../welfare.utils";
import type { WelfareAppointment } from "../welfare.types";

export default function HealthAppointmentPage() {
  const [appointments, setAppointments] = useState(
    demoAppointments.filter(
      (item) =>
        item.studentNumber === "STU/2026/001" &&
        item.appointmentType === "health",
    ),
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newAppointment: WelfareAppointment = {
      id: createReference("APT"),
      reference: createReference("APT"),
      studentName: "Alex Student",
      studentNumber: "STU/2026/001",
      service: "General health consultation",
      appointmentType: "health",
      appointmentDate: date,
      appointmentTime: time,
      status: "requested",
      location: "Campus Health Centre",
    };

    setAppointments((current) => [newAppointment, ...current]);
    setDate("");
    setMessage("A local appointment request has been created. It is not a confirmed booking.");
  }

  return (
    <div>
      <WelfarePageHeader
        title="Health appointment request"
        description="Request a general campus health service appointment."
      />

      <form onSubmit={submit} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <CalendarPlus className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Choose a preferred slot</h2>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Preferred date
            <input
              required
              type="date"
              min={new Date().toISOString().slice(0, 10)}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Preferred time
            <select value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3">
              {["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00"].map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Do not enter diagnoses, medication details or other sensitive medical
          information in this demonstration form.
        </p>

        <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
          <Send size={16} /> Submit request
        </button>

        {message && <p role="status" className="mt-3 text-sm text-emerald-700">{message}</p>}
      </form>

      <h2 className="mb-4 text-lg font-bold text-slate-900">My health appointments</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {appointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </div>
    </div>
  );
}
