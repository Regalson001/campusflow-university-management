
import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc";

export interface TableColumn<T> {
  id: string;
  header: string;
  accessor: (row: T) => unknown;
  sortable?: boolean;
  searchable?: boolean;
  className?: string;
  headerClassName?: string;
  cellClassName?: string;
  render?: (value: unknown, row: T) => ReactNode;
}

export interface TableSort {
  columnId: string;
  direction: SortDirection;
}

export interface DataTableState {
  search: string;
  page: number;
  pageSize: number;
  sort: TableSort | null;
}

export interface DataTablePagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  canPreviousPage: boolean;
  canNextPage: boolean;
}

export interface UseDataTableOptions<T> {
  data: T[];
  columns: TableColumn<T>[];
  initialPageSize?: number;
  searchable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  getRowId: (row: T) => string | number;
  title?: string;
  description?: string;
  searchPlaceholder?: string;
  pageSize?: number;
  pageSizeOptions?: number[];
  loading?: boolean;
  searchable?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  toolbarActions?: ReactNode;
  className?: string;
}
