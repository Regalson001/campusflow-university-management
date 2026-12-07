
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import type { TableColumn, TableSort } from "@/features/shared/data-table/table.types";

interface DataTableHeaderProps<T> {
  columns: TableColumn<T>[];
  sort: TableSort | null;
  onSort: (columnId: string) => void;
}

export default function DataTableHeader<T>({
  columns,
  sort,
  onSort,
}: DataTableHeaderProps<T>) {
  return (
    <thead className="bg-slate-50">
      <tr>
        {columns.map((column) => {
          const isActive = sort?.columnId === column.id;

          return (
            <th
              key={column.id}
              scope="col"
              className={`whitespace-nowrap px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500 ${
                column.headerClassName ?? ""
              }`}
            >
              {column.sortable === false ? (
                column.header
              ) : (
                <button
                  type="button"
                  onClick={() => onSort(column.id)}
                  className="inline-flex items-center gap-2 transition hover:text-indigo-700"
                >
                  {column.header}

                  {isActive && sort?.direction === "asc" ? (
                    <ArrowUp className="h-3.5 w-3.5 text-indigo-600" />
                  ) : isActive && sort?.direction === "desc" ? (
                    <ArrowDown className="h-3.5 w-3.5 text-indigo-600" />
                  ) : (
                    <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
                  )}
                </button>
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
