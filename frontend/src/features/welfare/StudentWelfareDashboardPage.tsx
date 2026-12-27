import {
  CalendarCheck,
  HeartHandshake,
  LifeBuoy,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import WelfarePageHeader from "../components/WelfarePageHeader";
import WelfareStatCard from "../components/WelfareStatCard";
import AppointmentCard from "../components/AppointmentCard";
import ServiceCard from "../components/ServiceCard";
import {
  demoAppointments,
  demoServices,
  demoSupportRequests,
} from "../welfare.data";

export default function StudentWelfareDashboardPage() {
  const studentAppointments = demoAppointments.filter(
    (item) => item.studentNumber === "STU/2026/001",
  );

  const studentRequests = demoSupportRequests.filter(
    (item) => item.studentNumber === "STU/2026/001",
  );

  return (
    <div>
      <WelfarePageHeader
        title="Student welfare centre"
        description="Find student support services, request assistance and manage your welfare appointments."
      />

      <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-700 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-widest text-indigo-200">
              YOUR CAMPUS SUPPORT NETWORK
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              Support is available when you need it.
            </h2>
            <p className="mt-2 text-sm leading-6 text-indigo-100">
              Access counselling, health services, financial assistance and
              accessibility support through the student welfare centre.
            </p>
            <Link
              to="/student/welfare/requests"
              className="mt-5 inline-flex rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              Request student support
            </Link>
          </div>
          <div className="hidden h-28 w-28 items-center justify-center rounded-full bg-white/10 sm:flex">
            <HeartHandshake size={55} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <WelfareStatCard
          label="My support requests"
          value={studentRequests.length}
          description="Demonstration records"
          icon={LifeBuoy}
        />
        <WelfareStatCard
          label="Appointments"
          value={studentAppointments.length}
          description="Your sample appointments"
          icon={CalendarCheck}
          tone="emerald"
        />
        <WelfareStatCard
          label="Support services"
          value={demoServices.length}
          description="Available service categories"
          icon={ShieldCheck}
          tone="blue"
        />
        <WelfareStatCard
          label="Student communities"
          value="4"
          description="Sample clubs and societies"
          icon={Users}
          tone="amber"
        />
      </div>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Support services</h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore the services available on campus.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {demoServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">Upcoming appointments</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {studentAppointments.map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      </section>
    </div>
  );
}
