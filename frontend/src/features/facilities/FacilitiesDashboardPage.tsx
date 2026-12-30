import {
  Building2,
  CheckCircle2,
  ClipboardList,
  Wrench,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import FacilityStatCard from "../components/FacilityStatCard";
import MaintenanceRequestCard from "../components/MaintenanceRequestCard";
import {
  demoBuildings,
  demoMaintenanceRequests,
  demoWorkOrders,
} from "../facilities.data";

export default function FacilitiesDashboardPage() {
  const navigate = useNavigate();

  const operational = demoBuildings.filter(
    (building) => building.status === "operational",
  ).length;

  const activeRequests = demoMaintenanceRequests.filter(
    (request) =>
      request.status !== "completed" && request.status !== "rejected",
  ).length;

  const criticalRequests = demoMaintenanceRequests.filter(
    (request) => request.priority === "critical",
  ).length;

  const completedOrders = demoWorkOrders.filter(
    (order) => order.status === "completed",
  ).length;

  return (
    <div className="space-y-7">
      <FacilitiesPageHeader
        title="Facilities overview"
        description="Monitor campus buildings, maintenance requests, work orders and facility performance from one central workspace."
        action={
          <button
            onClick={() => navigate("/admin/facilities/requests")}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            Review requests <ArrowRight size={16} />
          </button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <FacilityStatCard
          label="Campus buildings"
          value={demoBuildings.length}
          description="Buildings in the demo register"
          icon={Building2}
        />
        <FacilityStatCard
          label="Operational facilities"
          value={operational}
          description="Currently marked operational"
          icon={CheckCircle2}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <FacilityStatCard
          label="Active maintenance"
          value={activeRequests}
          description="Requests awaiting resolution"
          icon={Wrench}
          iconClassName="bg-amber-50 text-amber-600"
        />
        <FacilityStatCard
          label="Critical requests"
          value={criticalRequests}
          description="Require urgent review"
          icon={AlertTriangle}
          iconClassName="bg-rose-50 text-rose-600"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Recent maintenance requests
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Latest reported campus facility issues.
              </p>
            </div>
            <ClipboardList className="text-slate-400" size={21} />
          </div>

          <div className="space-y-3">
            {demoMaintenanceRequests.slice(0, 3).map((request) => (
              <MaintenanceRequestCard
                key={request.id}
                request={request}
                onView={() =>
                  navigate(`/admin/facilities/requests/${request.id}`)
                }
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Facility snapshot</h2>
          <p className="mt-1 text-sm text-slate-500">
            Current building status overview.
          </p>

          <div className="mt-5 space-y-4">
            {[
              {
                label: "Operational",
                count: demoBuildings.filter((b) => b.status === "operational")
                  .length,
                color: "bg-emerald-500",
              },
              {
                label: "Under maintenance",
                count: demoBuildings.filter((b) => b.status === "maintenance")
                  .length,
                color: "bg-amber-500",
              },
              {
                label: "Under inspection",
                count: demoBuildings.filter(
                  (b) => b.status === "under_inspection",
                ).length,
                color: "bg-blue-500",
              },
              {
                label: "Unavailable",
                count: demoBuildings.filter((b) => b.status === "unavailable")
                  .length,
                color: "bg-rose-500",
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold text-slate-900">
                    {item.count}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        demoBuildings.length
                          ? (item.count / demoBuildings.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-semibold text-indigo-900">
              Completed work orders
            </p>
            <p className="mt-1 text-2xl font-bold text-indigo-700">
              {completedOrders}
            </p>
            <p className="mt-1 text-xs text-indigo-700">
              Based on the current sample dataset.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
