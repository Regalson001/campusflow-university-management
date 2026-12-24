import { useState } from "react";
import { PackageCheck } from "lucide-react";
import SecuritySectionHeader from "../components/SecuritySectionHeader";
import { demoLostFoundItems } from "../security.data";
import type { LostFoundItem } from "../security.types";

export default function LostAndFoundManagementPage() {
  const [items, setItems] = useState<LostFoundItem[]>(demoLostFoundItems);

  function updateStatus(id: string, status: LostFoundItem["status"]) {
    setItems((current) =>
      current.map((item) => item.id === id ? { ...item, status } : item),
    );
  }

  return (
    <div>
      <SecuritySectionHeader title="Lost and Found Management" description="Manage sample lost property records and item collection status." />

      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-4">Item</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Reported</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-4"><p className="font-semibold">{item.title}</p><p className="text-xs text-slate-400">{item.id}</p></td>
                <td className="px-5 py-4">{item.category}</td>
                <td className="px-5 py-4">{item.locationFound}</td>
                <td className="px-5 py-4">{item.reportedAt}</td>
                <td className="px-5 py-4 capitalize">{item.status}</td>
                <td className="px-5 py-4">
                  <select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value as LostFoundItem["status"])} className="rounded-lg border px-2 py-2 text-xs" aria-label={`Update ${item.title} status`}>
                    <option value="unclaimed">Unclaimed</option>
                    <option value="stored">Stored</option>
                    <option value="claimed">Claimed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
        <PackageCheck size={20} />
        Verify ownership before releasing any property. Do not expose sensitive identification details in public listings.
      </div>
    </div>
  );
}
