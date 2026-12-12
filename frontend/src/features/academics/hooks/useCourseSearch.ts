import { useMemo, useState } from "react";
import type { Course } from "../academic.types";

export function useCourseSearch(courses: Course[]) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesSearch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.lecturer.toLowerCase().includes(query);

      const matchesDepartment =
        department === "All" ||
        course.department === department;

      const matchesSemester =
        semester === "All" ||
        course.semester === semester;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester
      );
    });
  }, [courses, search, department, semester]);

  return {
    search,
    setSearch,
    department,
    setDepartment,
    semester,
    setSemester,
    filteredCourses,
  };
}
