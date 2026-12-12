import { useCourseSearch } from "../hooks/useCourseSearch";
import { demoCourses } from "../academic.data";
import AcademicPageHeader from "@/components/shared/academics/AcademicPageHeader";
import CourseSearchFilters from "@/components/shared/academics/CourseSearchFilters";
import CourseCard from "@/components/shared/academics/CourseCard";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function CoursesPage() {
  const {
    search,
    setSearch,
    department,
    setDepartment,
    semester,
    setSemester,
    filteredCourses,
  } = useCourseSearch(demoCourses);

  return (
    <div className="space-y-7">
      <AcademicPageHeader
        title="Course Catalogue"
        description="Explore courses, review course information and access your academic units."
      />

      <CourseSearchFilters
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={setDepartment}
        semester={semester}
        onSemesterChange={setSemester}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing{" "}
          <strong className="text-slate-900">
            {filteredCourses.length}
          </strong>{" "}
          courses
        </p>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <AcademicEmptyState
          title="No matching courses"
          description="Try changing your search term or selecting a different department or semester."
        />
      )}
    </div>
  );
}
