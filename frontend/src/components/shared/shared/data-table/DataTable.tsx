
import DataTableHeader from "./DataTableHeader";
import DataTableToolbar from "./DataTableToolbar";
import DataTablePagination from "./DataTablePagination";
import DataTableEmptyState from "./DataTableEmptyState";
import DataTableSkeleton from "./DataTableSkeleton";

import { useDataTable } from "@/features/shared/data-table/useDataTable";
import type { DataTableProps } from "@/features/shared/data-table/table.types";

export default function DataTable<T>({
  data,
  columns,
  getRowId,
  title,
  description,
  searchPlaceholder = "Search records...",
  pageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
  loading = false,
  searchable = true,
  emptyTitle,
  emptyDescription,
  onRowClick,
  toolbarActions,
  className = "",
}: DataTableProps<T>) {
  const table = useDataTable({
    data,
    columns,
    initialPageSize: pageSize,
    searchable,
  });

  return (
    <section
      className={`min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}
    >
      {(title || description) && (
        <div className="border-b border-slate-100 px-5 py-5">
          {title && (
            <h2 className="text-base font-bold text-slate-900">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-1 text-sm text-slate-500">
              {description}
            </p>
          )}
        </div>
      )}

      <DataTableToolbar
        search={table.search}
        onSearchChange={table.setSearch}
        totalItems={table.totalItems}
        placeholder={searchPlaceholder}
        searchable={searchable}
        actions={toolbarActions}
      />

      {loading ? (
        <DataTableSkeleton
          rows={Math.min(pageSize, 8)}
          columns={columns.length}
        />
      ) : table.visibleData.length === 0 ? (
        <DataTableEmptyState
          title={emptyTitle}
          description={emptyDescription}
          searching={Boolean(table.search)}
        />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse text-sm">
            <DataTableHeader
              columns={columns}
              sort={table.sort}
              onSort={table.toggleSort}
            />

            <tbody className="divide-y divide-slate-100">
              {table.visibleData.map((row) => (
                <tr
                  key={getRowId(row)}
                  onClick={
                    onRowClick ? () => onRowClick(row) : undefined
                  }
                  onKeyDown={
                    onRowClick
                      ? (event) => {
                          if (
                            event.key === "Enter" ||
                            event.key === " "
                          ) {
                            event.preventDefault();
                            onRowClick(row);
                          }
                        }
                      : undefined
                  }
                  tabIndex={onRowClick ? 0 : undefined}
                  className={`group transition ${
                    onRowClick
                      ? "cursor-pointer hover:bg-indigo-50/40 focus:bg-indigo-50/40 focus:outline-none"
                      : "hover:bg-slate-50/70"
                  }`}
                >
                  {columns.map((column) => {
                    const value = column.accessor(row);

                    return (
                      <td
                        key={column.id}
                        className={`whitespace-nowrap px-5 py-4 text-sm text-slate-600 ${
                          column.cellClassName ?? ""
                        } ${column.className ?? ""}`}
                      >
                        {column.render
                          ? column.render(value, row)
                          : value === null || value === undefined || value === ""
                            ? "—"
                            : String(value)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && (
        <DataTablePagination
          page={table.page}
          pageSize={table.pageSize}
          totalItems={table.totalItems}
          totalPages={table.totalPages}
          startIndex={table.startIndex}
          endIndex={table.endIndex}
          canPreviousPage={table.canPreviousPage}
          canNextPage={table.canNextPage}
          pageSizeOptions={pageSizeOptions}
          onPageChange={table.setPage}
          onPageSizeChange={table.setPageSize}
          onPrevious={table.previousPage}
          onNext={table.nextPage}
          onFirst={table.firstPage}
          onLast={table.lastPage}
        />
      )}
    </section>
  );
}
