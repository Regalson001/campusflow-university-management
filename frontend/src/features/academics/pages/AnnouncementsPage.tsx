import { useMemo, useState } from "react";
import { demoAnnouncements } from "../academic.data";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import AnnouncementCard from "@/components/shared/academics/AnnouncementCard";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function AnnouncementsPage() {
  const [search, setSearch] = useState("");

  const announcements = useMemo(() => {
    const query = search.trim().toLowerCase();

    return demoAnnouncements.filter((item) => {
      return (
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query) ||
        item.author.toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Academic Announcements"
        description="Stay informed about university updates, course notices and important academic reminders."
      />

      <div className="max-w-xl">
        <label htmlFor="announcement-search" className="sr-only">
          Search announcements
        </label>

        <input
          id="announcement-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search announcements..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {announcements.map((announcement) => (
          <AnnouncementCard
            key={announcement.id}
            announcement={announcement}
          />
        ))}
      </div>

      {announcements.length === 0 && (
        <AcademicEmptyState
          title="No announcements found"
          description="Try another search term or check back later for new academic announcements."
        />
      )}
    </div>
  );
}
