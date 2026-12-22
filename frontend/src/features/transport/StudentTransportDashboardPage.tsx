import { BusFront, CalendarDays, CreditCard, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import TransportStatCard from "../components/TransportStatCard";
import TransportRouteCard from "../components/TransportRouteCard";
import TransportPassCard from "../components/TransportPassCard";
import { demoAnnouncements, demoPasses, demoRoutes, demoTrips } from "../transport.data";

export default function StudentTransportDashboardPage() {
  const myPass = demoPasses[0];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-blue-700">STUDENT SERVICES</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Campus Transport</h1>
        <p className="mt-2 text-sm text-slate-500">
          View campus routes, travel schedules and your transport pass.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TransportStatCard title="Available routes" value={demoRoutes.length} description="Published routes" icon={MapPin} />
        <TransportStatCard title="My pass" value="Active" description="Current demo pass" icon={CreditCard} />
        <TransportStatCard title="Today's trips" value={demoTrips.length} description="Scheduled demo trips" icon={CalendarDays} />
        <TransportStatCard title="Transport service" value="Operational" description="Check route notices" icon={BusFront} />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">My transport pass</h2>
            <Link to="/student/transport/pass" className="text-sm font-semibold text-blue-700">View pass</Link>
          </div>
          {myPass && <TransportPassCard pass={myPass} />}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Latest announcements</h2>
          <div className="mt-4 space-y-4">
            {demoAnnouncements.map((announcement) => (
              <div key={announcement.id} className="border-b border-slate-100 pb-4 last:border-0">
                <p className="font-semibold text-slate-800">{announcement.title}</p>
                <p className="mt-1 text-sm text-slate-500">{announcement.message}</p>
                <p className="mt-2 text-xs text-slate-400">{announcement.publishedAt}</p>
              </div>
            ))}
          </div>
          <Link to="/student/transport/announcements" className="mt-2 inline-block text-sm font-semibold text-blue-700">
            All announcements →
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Popular routes</h2>
          <Link to="/student/transport/routes" className="text-sm font-semibold text-blue-700">All routes</Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {demoRoutes.slice(0, 2).map((route) => (
            <TransportRouteCard key={route.id} route={route} />
          ))}
        </div>
      </section>
    </div>
  );
}
