
import { useMemo, useState } from "react";
import {
  Download,
  FileBarChart,
  GraduationCap,
  Users,
  BookOpen,
  Wallet,
  TrendingUp,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { initialAdminStudents } from "@/features/admin/admin.data";
import { initialAdminLecturers } from "@/features/admin/admin.data";
import { initialAdminPrograms } from "@/features/admin/admin.data";
import { initialAdminCourses } from "@/features/admin/courses.data";
import { initialAdminInvoices } from "@/features/admin/finance.data";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);

function exportCsv(filename: string, rows: string[][]) {
  const content = rows
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");

  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  anchor.click();

  URL.revokeObjectURL(url);
}

export default function AdminReportsPage() {
  const [reportType, setReportType] = useState("overview");
  const [period, setPeriod] = useState("2026/2027");

  const finance = useMemo(() => {
    const billed = initialAdminInvoices.reduce(
      (sum, invoice) => sum + invoice.amount,
      0,
    );

    const collected = initialAdminInvoices.reduce(
      (sum, invoice) => sum + invoice.amountPaid,
      0,
    );

    return {
      billed,
      collected,
      outstanding: billed - collected,
    };
  }, []);

  const attendanceData = [
    { label: "Monday", percentage: 88 },
    { label: "Tuesday", percentage: 92 },
    { label: "Wednesday", percentage: 81 },
    { label: "Thursday", percentage: 90 },
    { label: "Friday", percentage: 85 },
  ];

  const metrics = [
    {
      title: "Student records",
      value: initialAdminStudents.length.toString(),
      subtitle: "Sample records",
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Academic staff",
      value: initialAdminLecturers.length.toString(),
      subtitle: "Sample staff records",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Programmes",
      value: initialAdminPrograms.length.toString(),
      subtitle: "Academic programmes",
      icon: BookOpen,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Course units",
      value: initialAdminCourses.length.toString(),
      subtitle: "Catalogue records",
      icon: FileBarChart,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  function downloadReport() {
    if (reportType === "students") {
      exportCsv("campusflow-student-report.csv", [
        ["Admission Number", "Student", "Email", "Programme", "Year", "Status"],
        ...initialAdminStudents.map((student) => [
          student.admissionNo,
          student.name,
          student.email,
          student.programme,
          String(student.year),
          student.status,
        ]),
      ]);
      return;
    }

    if (reportType === "finance") {
      exportCsv("campusflow-financial-report.csv", [
        ["Invoice", "Student", "Billed", "Paid", "Outstanding", "Status"],
        ...initialAdminInvoices.map((invoice) => [
          invoice.invoiceNumber,
          invoice.studentName,
          String(invoice.amount),
          String(invoice.amountPaid),
          String(invoice.amount - invoice.amountPaid),
          invoice.status,
        ]),
      ]);
      return;
    }

    if (reportType === "academic") {
      exportCsv("campusflow-academic-report.csv", [
        ["Course Code", "Course", "Department", "Programme", "Credits", "Status"],
        ...initialAdminCourses.map((course) => [
          course.code,
          course.title,
          course.department,
          course.programme,
          String(course.credits),
          course.status,
        ]),
      ]);
      return;
    }

    exportCsv("campusflow-institutional-overview.csv", [
      ["Metric", "Value", "Reporting period"],
      ["Student records", String(initialAdminStudents.length), period],
      ["Academic staff", String(initialAdminLecturers.length), period],
      ["Programmes", String(initialAdminPrograms.length), period],
      ["Course units", String(initialAdminCourses.length), period],
      ["Total billed KES", String(finance.billed), period],
      ["Collected KES", String(finance.collected), period],
      ["Outstanding KES", String(finance.outstanding), period],
    ]);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            INSTITUTIONAL INTELLIGENCE
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Reports and Analytics
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review academic, administrative and financial indicators.
          </p>
        </div>

        <button
          type="button"
          onClick={downloadReport}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Download size={17} />
          Export selected report
        </button>
      </section>

      <Card padding="lg">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Report category
            </label>
            <select
              value={reportType}
              onChange={(event) => setReportType(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              <option value="overview">Institutional overview</option>
              <option value="students">Student report</option>
              <option value="academic">Academic report</option>
              <option value="finance">Financial report</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Reporting period
            </label>
            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
            >
              <option value="2026/2027">2026/2027</option>
              <option value="2025/2026">2025/2026</option>
              <option value="2024/2025">2024/2025</option>
            </select>
          </div>
        </div>
      </Card>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <Card key={metric.title} padding="lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{metric.title}</p>
                  <p className="mt-3 text-2xl font-bold text-slate-900">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {metric.subtitle}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${metric.color}`}>
                  <Icon size={21} />
                </div>
              </div>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Sample weekly attendance
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Illustrative attendance percentages
              </p>
            </div>
            <TrendingUp className="text-blue-600" size={21} />
          </div>

          <div className="mt-7 space-y-5">
            {attendanceData.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {item.percentage}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Financial performance
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Based on sample invoice records
              </p>
            </div>
            <Wallet className="text-emerald-600" size={21} />
          </div>

          <div className="mt-7 space-y-5">
            <div>
              <p className="text-sm text-slate-500">Total billed</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {formatCurrency(finance.billed)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Collected</p>
              <p className="mt-1 text-xl font-bold text-emerald-600">
                {formatCurrency(finance.collected)}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Outstanding balance</p>
              <p className="mt-1 text-xl font-bold text-amber-600">
                {formatCurrency(finance.outstanding)}
              </p>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-xs text-slate-500">
                <span>Collection rate</span>
                <span>
                  {finance.billed > 0
                    ? Math.round((finance.collected / finance.billed) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{
                    width: `${
                      finance.billed > 0
                        ? (finance.collected / finance.billed) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </Card>
      </section>

      <Card padding="lg">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">
              Report export centre
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Export the currently selected category for further analysis.
            </p>
          </div>
          <Badge tone="blue">{period}</Badge>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Student records", "students"],
            ["Academic catalogue", "academic"],
            ["Financial ledger", "finance"],
            ["Institutional overview", "overview"],
          ].map(([label, type]) => (
            <button
              type="button"
              key={type}
              onClick={() => setReportType(type)}
              className={`rounded-xl border p-4 text-left transition ${
                reportType === type
                  ? "border-blue-400 bg-blue-50"
                  : "border-slate-200 hover:border-blue-200"
              }`}
            >
              <p className="text-sm font-semibold text-slate-800">{label}</p>
              <p className="mt-1 text-xs text-slate-500">
                Select this report category
              </p>
            </button>
          ))}
        </div>
      </Card>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Reporting limitation:</strong> This version uses illustrative
        records and sample attendance figures. Production analytics must be
        generated from verified database records and a defined reporting period.
      </div>
    </div>
  );
}
