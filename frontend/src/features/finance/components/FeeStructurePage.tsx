import { useState } from "react";
import { demoFeeStructure } from "../finance.data";
import { formatCurrency } from "../finance.utils";
import FinancePageHeader from "../components/FinancePageHeader";
import FeeBreakdown from "../components/FeeBreakdown";

export default function FeeStructurePage() {
  const [selectedId, setSelectedId] = useState(
    demoFeeStructure[0]?.id ?? "",
  );

  const selected = demoFeeStructure.find(
    (item) => item.id === selectedId,
  );

  return (
    <div className="space-y-7">
      <FinancePageHeader
        title="Fee Structures"
        description="Review programme charges, semester fee schedules and itemised university fees."
        eyebrow="FINANCE ADMINISTRATION"
      />

      <div className="max-w-xl">
        <label
          htmlFor="fee-programme"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Select programme fee structure
        </label>

        <select
          id="fee-programme"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          {demoFeeStructure.map((item) => (
            <option key={item.id} value={item.id}>
              {item.programme} — {item.academicYear}
            </option>
          ))}
        </select>
      </div>

      {selected && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Academic year</p>
              <p className="mt-2 font-bold text-slate-900">
                {selected.academicYear}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Semester</p>
              <p className="mt-2 font-bold text-slate-900">
                {selected.semester}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs text-slate-500">Total structure value</p>
              <p className="mt-2 font-bold text-slate-900">
                {formatCurrency(
                  selected.items.reduce(
                    (sum, item) => sum + item.amount,
                    0,
                  ),
                  selected.currency,
                )}
              </p>
            </div>
          </div>

          <FeeBreakdown
            items={selected.items}
            currency={selected.currency}
          />
        </>
      )}
    </div>
  );
}
