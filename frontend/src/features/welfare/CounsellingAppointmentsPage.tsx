import { useState } from "react";
import { CalendarPlus, Send } from "lucide-react";
import WelfarePageHeader from "../components/WelfarePageHeader";
import AppointmentCard from "../components/AppointmentCard";
import WelfareEmptyState from "../components/WelfareEmptyState";
import { demoAppointments } from "../welfare.data";
import { createReference } from "../welfare.utils";
import type { WelfareAppointment } from "../welfare.types";

export default function CounsellingAppointmentsPage() {
  const [appointments, setAppointments] = useState(
    demoAppointments.filter(
      (item) =>
        item.studentNumber === "STU/2026/001" &&
        item.appointmentType === "counselling",
    ),
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const appointment: WelfareAppointment = {
      id: createReference("APT"),
      reference: createReference("APT"),
      studentName: "Alex Student",
      studentNumber: "STU/2026/001",
      service: "Student counselling",
      appointmentType: "counselling",
      appointmentDate: date,
      appointmentTime: time,
      status: "requested",
      location: "Student Support Centre",
    };

    setAppointments((current) => [appointment, ...current]);
    setDate("");
    setMessage("Your demonstration appointment request has been created. It is not a confirmed booking.");
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <WelfarePageHeader
        title="Counselling appointments"
        description="Request and review student counselling appointment slots."
      />

      <form onSubmit={submit} className="mb-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <CalendarPlus className="text-indigo-600" />
          <h2 className="font-bold text-slate-900">Request an appointment</h2>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Preferred date
            <input
              required
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Preferred time
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3"
            >
              {["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"].map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          This creates a local request only. Appointment availability and confirmation
          must be checked by the actual service provider.
        </p>

        <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white">
          <Send size={16} /> Request appointment
        </button>

        {message && <p role="status" className="mt-3 text-sm text-emerald-700">{message}</p>}
      </form>

      <h2 className="mb-4 text-lg font-bold text-slate-900">My appointments</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {appointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </div>

      {!appointments.length && (
        <WelfareEmptyState
          title="No counselling appointments"
          description="Your appointment requests will appear here."
        />
      )}
    </div>
  );
}
