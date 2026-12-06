
import { useMemo, useState } from "react";
import {
  Mail,
  MailOpen,
  Plus,
  Search,
  Send,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { lecturerCourses } from "@/features/lecturer/lecturer.data";

type LecturerMessage = {
  id: string;
  recipient: string;
  subject: string;
  message: string;
  courseCode: string;
  date: string;
  read: boolean;
};

const demoMessages: LecturerMessage[] = [
  {
    id: "lm-001",
    recipient: "Daniel Mwangi",
    subject: "Assignment feedback",
    message:
      "Your binary search tree implementation has been reviewed. Please check the feedback provided in the grading section.",
    courseCode: "CSC 301",
    date: "2026-12-05",
    read: false,
  },
  {
    id: "lm-002",
    recipient: "Mary Wanjiku",
    subject: "Course consultation",
    message:
      "Please visit during the scheduled consultation period if you need further clarification on the database assignment.",
    courseCode: "CSC 305",
    date: "2026-12-04",
    read: true,
  },
  {
    id: "lm-003",
    recipient: "Class announcement",
    subject: "Upcoming practical session",
    message:
      "Please remember to bring your laptops for the upcoming practical session. Review the preparation notes before attending.",
    courseCode: "CSC 301",
    date: "2026-12-03",
    read: true,
  },
];

export default function LecturerMessagesPage() {
  const [messages, setMessages] = useState(demoMessages);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<LecturerMessage | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [recipient, setRecipient] = useState("Class announcement");
  const [courseCode, setCourseCode] = useState(
    lecturerCourses[0]?.code ?? "",
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase();

    return messages.filter((item) =>
      [item.recipient, item.subject, item.message, item.courseCode].some(
        (value) => value.toLowerCase().includes(query),
      ),
    );
  }, [messages, search]);

  const openMessage = (item: LecturerMessage) => {
    setSelected(item);
    setMessages((current) =>
      current.map((messageItem) =>
        messageItem.id === item.id
          ? { ...messageItem, read: true }
          : messageItem,
      ),
    );
  };

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");

    if (!subject.trim() || !message.trim()) {
      setNotice("Enter both a subject and message.");
      return;
    }

    const newMessage: LecturerMessage = {
      id: `lm-${Date.now()}`,
      recipient: recipient.trim(),
      subject: subject.trim(),
      message: message.trim(),
      courseCode,
      date: new Date().toISOString().slice(0, 10),
      read: true,
    };

    setMessages((current) => [newMessage, ...current]);
    setSubject("");
    setMessage("");
    setShowComposer(false);
    setNotice("Message added to the local demo outbox.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-700">Communication</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Messages
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage course communication and student announcements.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowComposer(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={17} /> Compose message
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          {notice}
        </div>
      )}

      <Card className="p-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search messages..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-900">Message centre</h2>
            <p className="mt-1 text-sm text-slate-500">
              {messages.filter((item) => !item.read).length} unread messages
            </p>
          </div>
          <Mail className="text-blue-600" size={22} />
        </div>

        <div className="divide-y divide-slate-100">
          {filteredMessages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openMessage(item)}
              className="flex w-full items-start gap-4 p-5 text-left transition hover:bg-slate-50"
            >
              <span className="mt-1 rounded-xl bg-blue-50 p-3 text-blue-700">
                {item.read ? <MailOpen size={19} /> : <Mail size={19} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900">
                    {item.subject}
                  </span>
                  {!item.read && <Badge tone="blue">Unread</Badge>}
                </span>
                <span className="mt-1 block text-sm text-slate-600">
                  To: {item.recipient}
                </span>
                <span className="mt-1 block truncate text-sm text-slate-500">
                  {item.message}
                </span>
                <span className="mt-2 block text-xs text-slate-400">
                  {item.courseCode} · {item.date}
                </span>
              </span>
            </button>
          ))}

          {filteredMessages.length === 0 && (
            <div className="p-10 text-center text-sm text-slate-500">
              No matching messages.
            </div>
          )}
        </div>
      </Card>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge tone="blue">{selected.courseCode}</Badge>
                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  {selected.subject}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close message"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Recipient: {selected.recipient}
            </p>
            <p className="mt-1 text-xs text-slate-400">{selected.date}</p>
            <p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {selected.message}
            </p>
            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showComposer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Compose message
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Create a course communication message.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                aria-label="Close message composer"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={sendMessage} className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Course
                </span>
                <select
                  value={courseCode}
                  onChange={(event) => setCourseCode(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                >
                  {lecturerCourses.map((course) => (
                    <option key={course.id} value={course.code}>
                      {course.code} — {course.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Recipient
                </span>
                <input
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  required
                  placeholder="Class announcement or student name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Subject
                </span>
                <input
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  required
                  placeholder="Message subject"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Message
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                />
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowComposer(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <Send size={16} /> Add message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
