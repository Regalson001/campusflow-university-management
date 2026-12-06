
import { useMemo, useState } from "react";
import { Award, Download, Search, Save } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  initialAssignments,
  initialSubmissions,
  type AssignmentSubmission,
} from "@/features/lecturer/assignments.data";

export default function LecturerGradingPage() {
  const [assignmentId, setAssignmentId] = useState(
    initialAssignments[0]?.id ?? "",
  );
  const [submissions, setSubmissions] =
    useState<AssignmentSubmission[]>(initialSubmissions);
  const [search, setSearch] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const assignment = initialAssignments.find(
    (item) => item.id === assignmentId,
  );

  const visibleSubmissions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return submissions.filter((submission) => {
      const belongsToAssignment = submission.assignmentId === assignmentId;
      const matchesSearch = [
        submission.studentName,
        submission.admissionNumber,
      ].some((value) => value.toLowerCase().includes(query));

      return belongsToAssignment && matchesSearch;
    });
  }, [submissions, assignmentId, search]);

  const updateSubmission = (
    id: string,
    updates: Partial<AssignmentSubmission>,
  ) => {
    setSubmissions((current) =>
      current.map((submission) =>
        submission.id === id ? { ...submission, ...updates } : submission,
      ),
    );
    setSavedMessage("");
  };

  const gradedCount = visibleSubmissions.filter(
    (item) => item.marks !== null,
  ).length;

  const saveGrades = () => {
    setSavedMessage(
      "Grade changes are updated in this demo session. Connect the grading API to persist official results.",
    );
  };

  const exportGrades = () => {
    const rows = [
      ["Student", "Admission number", "Marks", "Feedback", "Status"],
      ...visibleSubmissions.map((item) => [
        item.studentName,
        item.admissionNumber,
        item.marks === null ? "" : String(item.marks),
        item.feedback,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `grades-${assignment?.title ?? "assignment"}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-700">Assessment centre</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Grading and marks
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review submissions, enter marks and provide student feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={exportGrades}
          disabled={visibleSubmissions.length === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <Download size={17} /> Export grades
        </button>
      </div>

      <Card className="p-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Select assignment
          </span>
          <select
            value={assignmentId}
            onChange={(event) => setAssignmentId(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            {initialAssignments.map((item) => (
              <option key={item.id} value={item.id}>
                {item.courseCode} — {item.title}
              </option>
            ))}
          </select>
        </label>
      </Card>

      {assignment && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-5">
              <Award className="text-blue-600" size={22} />
              <p className="mt-3 text-sm text-slate-500">Maximum marks</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {assignment.totalMarks}
              </p>
            </Card>
            <Card className="p-5">
              <Award className="text-emerald-600" size={22} />
              <p className="mt-3 text-sm text-slate-500">Graded submissions</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {gradedCount}
              </p>
            </Card>
            <Card className="p-5">
              <Award className="text-amber-600" size={22} />
              <p className="mt-3 text-sm text-slate-500">Awaiting grading</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {visibleSubmissions.length - gradedCount}
              </p>
            </Card>
          </div>

          <Card className="p-5">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search students..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <h2 className="font-bold text-slate-900">
                {assignment.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {assignment.courseCode} · Maximum {assignment.totalMarks} marks
              </p>
            </div>

            <div className="space-y-4 p-5">
              {visibleSubmissions.map((submission) => (
                <div
                  key={submission.id}
                  className="rounded-2xl border border-slate-100 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {submission.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {submission.admissionNumber}
                      </p>
                    </div>
                    <Badge
                      tone={
                        submission.status === "Submitted"
                          ? "green"
                          : submission.status === "Late"
                            ? "amber"
                            : "red"
                      }
                    >
                      {submission.status}
                    </Badge>
                  </div>

                  {submission.submittedAt && (
                    <p className="mt-3 text-xs text-slate-500">
                      Submitted: {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                  )}

                  <div className="mt-4 grid gap-4 sm:grid-cols-[160px_1fr]">
                    <label>
                      <span className="mb-2 block text-xs font-semibold text-slate-600">
                        Marks
                      </span>
                      <input
                        type="number"
                        min="0"
                        max={assignment.totalMarks}
                        disabled={submission.status === "Pending"}
                        value={submission.marks ?? ""}
                        onChange={(event) => {
                          const value =
                            event.target.value === ""
                              ? null
                              : Number(event.target.value);

                          if (
                            value !== null &&
                            (!Number.isFinite(value) ||
                              value < 0 ||
                              value > assignment.totalMarks)
                          ) {
                            return;
                          }

                          updateSubmission(submission.id, { marks: value });
                        }}
                        placeholder="Enter marks"
                        className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100"
                      />
                    </label>

                    <label>
                      <span className="mb-2 block text-xs font-semibold text-slate-600">
                        Feedback
                      </span>
                      <textarea
                        rows={2}
                        value={submission.feedback}
                        disabled={submission.status === "Pending"}
                        onChange={(event) =>
                          updateSubmission(submission.id, {
                            feedback: event.target.value,
                          })
                        }
                        placeholder="Write feedback for the student..."
                        className="w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100"
                      />
                    </label>
                  </div>
                </div>
              ))}

              {visibleSubmissions.length === 0 && (
                <div className="py-8 text-center text-sm text-slate-500">
                  No submissions found for this assignment.
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-5">
              {savedMessage && (
                <p className="max-w-xl text-xs text-emerald-700">
                  {savedMessage}
                </p>
              )}
              <button
                type="button"
                onClick={saveGrades}
                className="ml-auto inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <Save size={17} /> Save grade changes
              </button>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
