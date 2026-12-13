import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, UploadCloud } from "lucide-react";
import { demoAssignments } from "../academic.data";
import { formatAcademicDate } from "../academic.utils";
import AcademicStatusBadge from "@/components/shared/academics/AcademicStatusBadge";
import AcademicEmptyState from "@/components/shared/academics/AcademicEmptyState";

export default function AssignmentSubmissionPage() {
  const { assignmentId } = useParams();
  const [file, setFile] = useState<File | null>(null);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const assignment = demoAssignments.find(
    (item) => item.id === assignmentId,
  );

  if (!assignment) {
    return (
      <AcademicEmptyState
        title="Assignment not found"
        description="The assignment may have been removed or the link may be incorrect."
      />
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setMessage("Please select a file before submitting.");
      return;
    }

    setMessage(
      `Demo submission prepared for ${assignment.title}. Connect the upload API to save it permanently.`,
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <Link
        to="/student/assignments"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
      >
        <ArrowLeft size={16} />
        Back to assignments
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-blue-700">
            {assignment.courseCode}
          </span>
          <AcademicStatusBadge status={assignment.status} />
        </div>

        <h1 className="mt-3 text-2xl font-bold text-slate-950">
          {assignment.title}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {assignment.courseTitle}
        </p>

        <p className="mt-6 text-sm leading-7 text-slate-600">
          {assignment.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
          <div>
            <p className="text-xs text-slate-400">Due date</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatAcademicDate(assignment.dueDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Total marks</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {assignment.totalMarks}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="assignment-file"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Upload your assignment
            </label>

            <label
              htmlFor="assignment-file"
              className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50"
            >
              <UploadCloud
                size={30}
                className="text-blue-600"
              />
              <span className="mt-3 text-sm font-semibold text-slate-800">
                Choose a file to upload
              </span>
              <span className="mt-1 text-xs text-slate-500">
                Select a document from your device.
              </span>

              {file && (
                <span className="mt-3 text-xs font-semibold text-emerald-700">
                  Selected: {file.name}
                </span>
              )}
            </label>

            <input
              id="assignment-file"
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.zip"
              onChange={(event) =>
                setFile(event.target.files?.[0] ?? null)
              }
            />
          </div>

          <div>
            <label
              htmlFor="submission-comment"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Submission note
            </label>

            <textarea
              id="submission-comment"
              rows={4}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Add a note for your lecturer (optional)..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {message && (
            <p role="status" className="rounded-xl bg-blue-50 p-3 text-sm text-blue-800">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Prepare submission
          </button>

          <p className="text-xs leading-5 text-slate-400">
            This interface currently demonstrates file selection only.
            It does not upload or store the file on a server.
          </p>
        </form>
      </div>
    </div>
  );
}
