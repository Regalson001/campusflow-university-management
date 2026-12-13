import { useMemo, useState } from "react";
import { demoCourses, demoMaterials } from "../academic.data";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import MaterialList from "@/components/shared/academics/MaterialList";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function CourseMaterialsPage() {
  const [courseId, setCourseId] = useState("all");

  const materials = useMemo(() => {
    if (courseId === "all") return demoMaterials;

    return demoMaterials.filter(
      (material) => material.courseId === courseId,
    );
  }, [courseId]);

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Learning Materials"
        description="Access lecture notes, presentations and other course learning resources."
      />

      <div className="max-w-md">
        <label
          htmlFor="material-course"
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          Filter by course
        </label>

        <select
          id="material-course"
          value={courseId}
          onChange={(event) => setCourseId(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All courses</option>

          {demoCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.code} — {course.title}
            </option>
          ))}
        </select>
      </div>

      {materials.length ? (
        <MaterialList materials={materials} />
      ) : (
        <AcademicEmptyState
          title="No materials available"
          description="There are currently no learning resources for the selected course."
        />
      )}
    </div>
  );
}
