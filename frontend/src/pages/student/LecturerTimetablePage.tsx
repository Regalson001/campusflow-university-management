import { CalendarDays, BookOpen, MapPin } from "lucide-react";
import TimetableCalendar from "../components/TimetableCalendar";
import AttendanceStatCard from "../components/AttendanceStatCard";
import { demoTimetable } from "../attendance.data";

export default function LecturerTimetablePage() {
  const lecturer = "Dr. Miriam Wanjiku";
  const classes = demoTimetable.filter(
    (item) => item.lecturerName === lecturer,
  );

  const uniqueRooms = new Set(classes.map((item) => item.room)).size;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-indigo-600">
          Lecturer workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Teaching Timetable
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review your assigned teaching sessions and locations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AttendanceStatCard
          title="Weekly classes"
          value={classes.length}
          description="Assigned sample sessions"
          icon={CalendarDays}
        />
        <AttendanceStatCard
          title="Courses"
          value={new Set(classes.map((item) => item.courseCode)).size}
          description="Unique course codes"
          icon={BookOpen}
          iconClassName="bg-emerald-50 text-emerald-600"
        />
        <AttendanceStatCard
          title="Teaching rooms"
          value={uniqueRooms}
          description="Unique scheduled rooms"
          icon={MapPin}
          iconClassName="bg-blue-50 text-blue-600"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold text-slate-900">
          {lecturer}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Weekly teaching schedule · Demonstration data
        </p>
      </div>

      <TimetableCalendar classes={classes} />
    </div>
  );
}
