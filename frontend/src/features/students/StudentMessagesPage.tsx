
import { useMemo, useState } from "react";
import {
  Archive,
  Mail,
  MailOpen,
  MessageSquare,
  Search,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import {
  studentMessages,
  type StudentMessage,
} from "@/features/student/student.data";

export default function StudentMessagesPage() {
  const [messages, setMessages] = useState(studentMessages);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedMessage, setSelectedMessage] =
    useState<StudentMessage | null>(null);

  const filteredMessages = useMemo(() => {
    const query = search.toLowerCase().trim();

    return messages.filter((message) => {
      const matchesCategory =
        category === "All" || message.category === category;

      const matchesSearch =
        !query ||
        message.subject.toLowerCase().includes(query) ||
        message.sender.toLowerCase().includes(query) ||
        message.preview.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [messages, search, category]);

  const unreadCount = messages.filter((message) => message.unread).length;

  function openMessage(message: StudentMessage) {
    setSelectedMessage(message);
    setMessages((current) =>
      current.map((item) =>
        item.id === message.id ? { ...item, unread: false } : item,
      ),
    );
  }

  function archiveMessage(messageId: string) {
    setMessages((current) =>
      current.filter((message) => message.id !== messageId),
    );
    setSelectedMessage(null);
  }

  return (
    <div className="space-y-7">
      <div>
        <Badge tone="blue">Communication centre</Badge>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
          Messages and announcements
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review important academic and university communications.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card padding="sm">
          <p className="text-xs text-slate-500">All messages</p>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {messages.length}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-slate-500">Unread</p>
          <p className="mt-2 text-2xl font-extrabold text-indigo-600">
            {unreadCount}
          </p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-slate-500">Read</p>
          <p className="mt-2 text-2xl font-extrabold text-emerald-600">
            {messages.length - unreadCount}
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <Input
              placeholder="Search messages..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search messages"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Academic", "Finance", "General"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={[
                  "rounded-lg px-3 py-2 text-xs font-semibold",
                  category === item
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                ].join(" ")}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {filteredMessages.map((message) => (
            <div
              key={message.id}
              className="flex items-start gap-3 py-5 first:pt-2 last:pb-2"
            >
              <span
                className={[
                  "mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                  message.unread
                    ? "bg-indigo-50 text-indigo-600"
                    : "bg-slate-100 text-slate-500",
                ].join(" ")}
              >
                {message.unread ? (
                  <Mail className="h-5 w-5" />
                ) : (
                  <MailOpen className="h-5 w-5" />
                )}
              </span>

              <button
                type="button"
                onClick={() => openMessage(message)}
                className="min-w-0 flex-1 text-left"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={[
                      "text-sm",
                      message.unread
                        ? "font-extrabold text-slate-900"
                        : "font-semibold text-slate-700",
                    ].join(" ")}
                  >
                    {message.subject}
                  </p>
                  {message.unread && <Badge tone="blue">New</Badge>}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {message.sender} · {message.role}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                  {message.preview}
                </p>
              </button>

              <div className="shrink-0 text-right">
                <p className="text-[10px] text-slate-400">{message.date}</p>
                <button
                  type="button"
                  onClick={() => archiveMessage(message.id)}
                  className="mt-3 rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                  aria-label={`Archive ${message.subject}`}
                  title="Remove from this demo inbox"
                >
                  <Archive className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          {filteredMessages.length === 0 && (
            <div className="py-12 text-center">
              <Search className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-slate-800">
                No messages found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try another search or message category.
              </p>
            </div>
          )}
        </div>
      </Card>

      <Modal
        open={Boolean(selectedMessage)}
        onClose={() => setSelectedMessage(null)}
        title={selectedMessage?.subject ?? "Message"}
        description={selectedMessage?.sender}
      >
        {selectedMessage && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">{selectedMessage.category}</Badge>
              <span className="text-xs text-slate-400">
                {selectedMessage.date}
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">
                From: {selectedMessage.sender}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {selectedMessage.role}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
              {selectedMessage.preview}
            </div>
            <p className="text-xs text-slate-400">
              This is a sample message. Live messaging and replies will be
              implemented through the backend communication service.
            </p>
            <button
              type="button"
              onClick={() => setSelectedMessage(null)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <MessageSquare className="h-4 w-4" /> Close message
            </button>
          </div>
        )}
      </Modal>

      <p className="text-center text-xs text-slate-400">
        Sample inbox. Messages are held in frontend state and are not delivered
        to or received from a live messaging service.
      </p>
    </div>
  );
}
