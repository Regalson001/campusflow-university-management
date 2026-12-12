import { useState } from "react";
import type { Course } from "../academic.types";

export function useEnrollment(initialCourses: Course[] = []) {
  const [enrolledIds, setEnrolledIds] = useState<string[]>(
    initialCourses
      .filter((course) => course.status === "enrolled")
      .map((course) => course.id),
  );

  const [message, setMessage] = useState("");

  function enroll(course: Course) {
    if (enrolledIds.includes(course.id)) {
      setMessage("You are already enrolled in this course.");
      return;
    }

    if (course.enrolled >= course.capacity) {
      setMessage("This course has reached its enrollment capacity.");
      return;
    }

    setEnrolledIds((current) => [...current, course.id]);
    setMessage(`Enrollment requested for ${course.code}.`);
  }

  function withdraw(courseId: string) {
    setEnrolledIds((current) =>
      current.filter((id) => id !== courseId),
    );
    setMessage("The course was removed from your local enrollment list.");
  }

  return {
    enrolledIds,
    message,
    enroll,
    withdraw,
  };
}
