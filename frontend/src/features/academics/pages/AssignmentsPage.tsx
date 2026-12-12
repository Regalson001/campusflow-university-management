import { useMemo, useState } from "react";
import { demoAssignments } from "../academic.data";
import type { AssessmentStatus } from "../academic.types";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import AssignmentCard from "@/components/shared/academics/AssignmentCard";

const filters = [
  "all",
  "upcoming",
  "submitted",
  "graded",
  "overdue",
] as const;

export default function AssignmentsPage() {
  const [filter, setFilter] =
    useState<(typeof filters)[number]>("all");

  const assignments = useMemo(() => {
    return demoAssignments.filter((assignment) => {
      if (filter === "all") return true;
      return assignment.status === filter;
    });
  }, [filter]);

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Assignments & Assessments"
        description="Track your coursework, submission deadlines and assessment results."
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
              filter === item
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
        {assignments.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
            onOpen={(item) => {
              window.location.href =
                `/student/assignments/${item.id}`;
            }}
          />
        ))}
      </div>

      {assignments.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No {filter === "all" ? "" : filter} assignments found.
        </div>
      )}
    </div>
  );
}
