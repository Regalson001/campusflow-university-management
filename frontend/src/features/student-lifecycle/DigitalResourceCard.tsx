import { ExternalLink, BookOpen, Video, Database, FileText } from "lucide-react";
import type { DigitalResource } from "../library.types";

const icons = {
  ebook: BookOpen,
  journal: FileText,
  database: Database,
  video: Video,
  guide: FileText,
};

export default function DigitalResourceCard({
  resource,
}: {
  resource: DigitalResource;
}) {
  const Icon = icons[resource.type];

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={22} />
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-indigo-600">
        {resource.type}
      </p>
      <h3 className="mt-2 font-bold text-slate-900">{resource.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{resource.description}</p>
      <p className="mt-4 text-xs text-slate-500">Provider: {resource.provider}</p>
      <a
        href={resource.accessUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600"
      >
        {resource.accessLabel} <ExternalLink size={14} />
      </a>
    </article>
  );
}
