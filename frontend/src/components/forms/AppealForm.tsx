import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

interface AppealSubmission {
  courseCode: string;
  reason: string;
}

interface Props {
  courses: string[];
  onSubmit: (appeal: AppealSubmission) => void;
}

export default function AppealForm({ courses, onSubmit }: Props) {
  const [courseCode, setCourseCode] = useState(courses[0] ?? "");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!courseCode) {
      setError("Please select a course.");
      return;
    }

    if (reason.trim().length < 20) {
      setError("Please provide at least 20 characters explaining your request.");
      return;
    }

    onSubmit({
      courseCode,
      reason: reason.trim(),
    });

    setReason("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5"
    >
      <h2 className="font-semibold text-slate-900">
        Submit a grade appeal
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Provide the course and a clear explanation for your review request.
      </p>

      <label className="mt-5 block text-xs font-semibold text-slate-500">
        Course
        <select
          value={courseCode}
          onChange={(event) => setCourseCode(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal text-slate-800"
        >
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-4 block text-xs font-semibold text-slate-500">
        Reason for appeal
        <textarea
          rows={5}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Explain which marks you would like reviewed and why..."
          className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal text-slate-800 outline-none focus:border-indigo-500"
        />
      </label>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        <Send size={16} />
        Submit appeal
      </button>
    </form>
  );
}
