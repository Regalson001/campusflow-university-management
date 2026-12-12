import {
  Download,
  FileText,
  FileVideo,
  Presentation,
  ExternalLink,
} from "lucide-react";
import type { CourseMaterial } from "@/features/academics/academic.types";
import { formatAcademicDate } from "@/features/academics/academic.utils";

interface Props {
  materials: CourseMaterial[];
}

export default function MaterialList({ materials }: Props) {
  const icons = {
    PDF: FileText,
    DOCX: FileText,
    PPTX: Presentation,
    VIDEO: FileVideo,
    LINK: ExternalLink,
  };

  return (
    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
      {materials.map((material) => {
        const Icon = icons[material.fileType];

        return (
          <div
            key={material.id}
            className="flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Icon size={20} />
              </span>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {material.title}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {material.fileType}
                  {material.size ? ` · ${material.size}` : ""}
                  {" · "}
                  {formatAcademicDate(material.uploadedAt)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {material.description}
                </p>
              </div>
            </div>

            {material.url ? (
              <a
                href={material.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download size={15} />
                Open
              </a>
            ) : (
              <span className="text-xs text-slate-400">
                Awaiting file upload
              </span>
            )}
          </div>
        );
      })}

      {materials.length === 0 && (
        <p className="p-8 text-center text-sm text-slate-500">
          No learning materials have been uploaded.
        </p>
      )}
    </div>
  );
}
