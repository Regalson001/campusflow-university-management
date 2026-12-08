
import { useState } from "react";
import { Plus, Download } from "lucide-react";
import DataTable from "@/components/shared/data-table/DataTable";
import type { TableColumn } from "@/features/shared/data-table/table.types";

interface Student {
  id: string;
  admissionNumber: string;
  fullName: string;
  email: string;
  program: string;
  yearOfStudy: number;
  status: "Active" | "Suspended" | "Graduated";
}

const initialStudents: Student[] = [
  {
    id: "1",
    admissionNumber: "CF/2026/001",
    fullName: "James Mwangi",
    email: "james@example.com",
    program: "Computer Science",
    yearOfStudy: 2,
    status: "Active",
  },
  {
    id: "2",
    admissionNumber: "CF/2026/002",
    fullName: "Mary Wanjiku",
    email: "mary@example.com",
    program: "Business Information Technology",
    yearOfStudy: 3,
    status: "Active",
  },
  {
    id: "3",
    admissionNumber: "CF/2026/003",
    fullName: "Daniel Otieno",
    email: "daniel@example.com",
    program: "Information Technology",
    yearOfStudy: 1,
    status: "Suspended",
  },
  {
    id: "4",
    admissionNumber: "CF/2026/004",
    fullName: "Grace Achieng",
    email: "grace@example.com",
    program: "Software Engineering",
    yearOfStudy: 4,
    status: "Graduated",
  },
];

export default function StudentsTableExample() {
  const [students] = useState(initialStudents);

  const columns: TableColumn<Student>[] = [
    {
      id: "admissionNumber",
      header: "Admission Number",
      accessor: (student) => student.admissionNumber,
    },
    {
      id: "fullName",
      header: "Student",
      accessor: (student) => student.fullName,
      render: (_, student) => (
        <div>
          <p className="font-semibold text-slate-900">
            {student.fullName}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">
            {student.email}
          </p>
        </div>
      ),
    },
    {
      id: "program",
      header: "Program",
      accessor: (student) => student.program,
    },
    {
      id: "yearOfStudy",
      header: "Year",
      accessor: (student) => student.yearOfStudy,
      render: (value) => `Year ${value}`,
    },
    {
      id: "status",
      header: "Status",
      accessor: (student) => student.status,
      render: (value) => {
        const status = String(value);

        const styles: Record<string, string> = {
          Active: "bg-emerald-50 text-emerald-700",
          Suspended: "bg-rose-50 text-rose-700",
          Graduated: "bg-blue-50 text-blue-700",
        };

        return (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
              styles[status] ?? "bg-slate-100 text-slate-600"
            }`}
          >
            {status}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Student Directory
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage registered university students.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            onClick={() => window.print()}
          >
            <Download className="h-4 w-4" />
            Print
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Add Student
          </button>
        </div>
      </div>

      <DataTable
        title="Registered Students"
        description="Student directory and academic registration overview."
        data={students}
        columns={columns}
        getRowId={(student) => student.id}
        searchPlaceholder="Search by name, admission number or program..."
        pageSize={10}
        onRowClick={(student) => {
          console.log("Selected student:", student);
        }}
        emptyTitle="No students found"
        emptyDescription="Try changing your search or add a student."
      />
    </div>
  );
}
