import { useState } from "react";
import { Megaphone, Plus } from "lucide-react";
import { demoAnnouncements } from "../hr.data";
import type { HRAnnouncement } from "../hr.types";
import HRPageHeader from "../components/HRPageHeader";

export default function HRAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(demoAnnouncements);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General HR");
  const [priority, setPriority] = useState<HRAnnouncement["priority"]>("normal");

  function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const item: HRAnnouncement = {
      id: `HRA-${Date.now()}`,
      title,
      content,
      category,
      publishedAt: new Date().toISOString().slice(0, 10),
      author: "HR Administrator",
      priority,
    };
    setAnnouncements((current) => [item, ...current]);
    setTitle("");
    setContent("");
  }

  return (
    <div className="space-y-6">
      <HRPageHeader title="HR Announcements" description="Publish employee notices, policy updates and professional development announcements." />

      <form onSubmit={publish} className="grid gap-3 rounded-2xl border bg-white p-5">
        <h2 className="font-bold">Create announcement</h2>
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Announcement title" className="rounded-lg border p-3 text-sm" />
        <div className="grid gap-3 sm:grid-cols-2">
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="rounded-lg border p-3 text-sm" />
          <select value={priority} onChange={(e) => setPriority(e.target.value as HRAnnouncement["priority"])} className="rounded-lg border p-3 text-sm">
            <option value="normal">Normal priority</option>
            <option value="important">Important</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
        <textarea required value={content} onChange={(e) => setContent(e.target.value)} rows={4} placeholder="Announcement content..." className="rounded-lg border p-3 text-sm" />
        <button className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 text-sm font-semibold text-white"><Plus size={16} /> Publish locally</button>
      </form>

      <div className="space-y-3">
        {announcements.map((item) => (
          <article key={item.id} className="rounded-2xl border bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><Megaphone size={20} /></div>
              <div className="flex-1">
                <p className="font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">{item.category} · {item.publishedAt} · {item.author}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize">{item.priority}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">{item.content}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
