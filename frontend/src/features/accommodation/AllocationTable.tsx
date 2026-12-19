import type { RoomAllocation } from "../accommodation.types";

export default function AllocationTable({
  allocations,
}: {
  allocations: RoomAllocation[];
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-4">Student</th>
            <th className="px-5 py-4">Student ID</th>
            <th className="px-5 py-4">Hostel</th>
            <th className="px-5 py-4">Room</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {allocations.map((allocation) => (
            <tr key={allocation.id}>
              <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-900">{allocation.studentName}</td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-500">{allocation.studentId}</td>
              <td className="whitespace-nowrap px-5 py-4 text-slate-600">{allocation.hostelName}</td>
              <td className="px-5 py-4 text-slate-600">{allocation.roomNumber}</td>
              <td className="px-5 py-4">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                  {allocation.status.replace("_", " ")}
                </span>
              </td>
            </tr>
          ))}
          {allocations.length === 0 && (
            <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-500">No allocations found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
