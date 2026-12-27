import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import WelfarePageHeader from "../components/WelfarePageHeader";
import ServiceCard from "../components/ServiceCard";
import { demoServices } from "../welfare.data";

export default function HealthServicesPage() {
  const services = demoServices.filter((item) => item.category === "Health");

  return (
    <div>
      <WelfarePageHeader
        title="Campus health services"
        description="Find information about campus health services and request a general appointment."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <ShieldCheck size={23} />
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-900">Health service information</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p className="flex items-center gap-2"><MapPin size={16} /> Campus Health Centre</p>
            <p className="flex items-center gap-2"><Clock size={16} /> Contact the institution to verify operating hours.</p>
          </div>
          <Link to="/student/welfare/health/appointment" className="mt-6 inline-block rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
            Request appointment
          </Link>
        </section>
      </div>

      <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-5">
        <h3 className="font-bold text-rose-900">Urgent medical assistance</h3>
        <p className="mt-2 text-sm leading-6 text-rose-800">
          Do not use this portal for emergencies. If someone may be in immediate
          danger or needs urgent medical attention, contact local emergency
          services or go to the nearest appropriate emergency facility.
        </p>
      </div>
    </div>
  );
}
