import { useParams, Link } from "react-router-dom";
import { students } from "../student-lifecycle.data";
import StudentProfileCard from "../components/StudentProfileCard";
import { formatLifecycleDate } from "../student-lifecycle.utils";

export default function StudentProfileAdminPage() {
  const { studentId } = useParams();
  const student = students.find(
    (record) => record.id === studentId || record.admissionNumber === studentId,
  );

  if (!student) {
    return (
      <main className="p-8">
        <h1 className="text-xl font-bold">Student record not found</h1>
        <Link to="/admin/students" className="mt-3 inline-block text-indigo-600">Return to directory</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <header>
        <p className="text-sm font-semibold text-indigo-600">STUDENT RECORD</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Student profile</h1>
      </header>
      <StudentProfileCard student={student} />
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold text-slate-900">Administrative information</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs text-slate-500">Date joined</dt><dd className="mt-1 text-sm font-medium">{formatLifecycleDate(student.joinedAt)}</dd></div>
          <div><dt className="text-xs text-slate-500">Intake</dt><dd className="mt-1 text-sm font-medium">{student.intake}</dd></div>
          <div><dt className="text-xs text-slate-500">Department</dt><dd className="mt-1 text-sm font-medium">{student.department}</dd></div>
          <div><dt className="text-xs text-slate-500">Year of study</dt><dd className="mt-1 text-sm font-medium">{student.yearOfStudy}</dd></div>
        </dl>
      </section>
    </main>
  );
}
