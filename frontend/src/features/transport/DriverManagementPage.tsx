import { useState } from "react";
import TransportSectionHeader from "../components/TransportSectionHeader";
import DriverCard from "../components/DriverCard";
import { demoDrivers } from "../transport.data";

export default function DriverManagementPage() {
  const [search, setSearch] = useState("");

  const drivers = demoDrivers.filter((driver) =>
    `${driver.name} ${driver.licenceNumber} ${driver.phone}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <TransportSectionHeader title="Driver Management" description="Review driver profiles, licence records and duty status." />
      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by driver name, phone or licence..." className="mb-6 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500" />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {drivers.map((driver) => <DriverCard key={driver.id} driver={driver} />)}
      </div>
      {!drivers.length && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">No drivers found.</p>}
    </div>
  );
}
