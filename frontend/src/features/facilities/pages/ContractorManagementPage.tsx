import { useState } from "react";
import { Building2, Search } from "lucide-react";
import FacilitiesPageHeader from "../components/FacilitiesPageHeader";
import ContractorStatusBadge from "../components/ContractorStatusBadge";
import { demoContractors } from "../facilities.data";
import { formatFacilityDate } from "../facilities.utils";

export default function ContractorManagementPage() {
  const [search, setSearch] = useState("");

  const contractors = demoContractors.filter((item) =>
    `${item.companyName} ${item.serviceCategory}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <FacilitiesPageHeader
        title="Contractor management"
        description="Review external service-provider records, contract periods and contractor status."
      />

      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search contractors..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {contractors.map((contractor) => (
          <article key={contractor.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Building2 size={22} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">{contractor.companyName}</h2>
                  <p className="mt-1 text-xs text-slate-500">{contractor.serviceCategory}</p>
                </div>
              </div>
              <ContractorStatusBadge status={contractor.status} />
            </div>

            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Contact person</p>
                <p className="mt-1 font-medium">{contractor.contactPerson}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Phone</p>
                <p className="mt-1 font-medium">{contractor.phone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Email</p>
                <p className="mt-1 break-all font-medium">{contractor.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Contract period</p>
                <p className="mt-1 font-medium">
                  {formatFacilityDate(contractor.contractStart)} – {formatFacilityDate(contractor.contractEnd)}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
