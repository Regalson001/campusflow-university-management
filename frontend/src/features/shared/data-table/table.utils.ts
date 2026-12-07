
import type {
  SortDirection,
  TableColumn,
} from "./table.types";

export function normalizeTableSearch(value: unknown): string {
  if (value === null || value === undefined) {
    return "";
  }

  if (value instanceof Date) {
    return value.toLocaleDateString();
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterTableData<T>(
  data: T[],
  columns: TableColumn<T>[],
  search: string,
): T[] {
  const query = normalizeTableSearch(search);

  if (!query) {
    return data;
  }

  const searchableColumns = columns.filter(
    (column) => column.searchable !== false,
  );

  return data.filter((row) =>
    searchableColumns.some((column) => {
      const value = column.accessor(row);
      return normalizeTableSearch(value).includes(query);
    }),
  );
}

export function compareTableValues(
  first: unknown,
  second: unknown,
  direction: SortDirection,
): number {
  const multiplier = direction === "asc" ? 1 : -1;

  if (first === second) {
    return 0;
  }

  if (first === null || first === undefined) {
    return 1 * multiplier;
  }

  if (second === null || second === undefined) {
    return -1 * multiplier;
  }

  if (
    typeof first === "number" &&
    typeof second === "number"
  ) {
    return (first - second) * multiplier;
  }

  if (first instanceof Date && second instanceof Date) {
    return (first.getTime() - second.getTime()) * multiplier;
  }

  return String(first).localeCompare(String(second), undefined, {
    numeric: true,
    sensitivity: "base",
  }) * multiplier;
}

export function sortTableData<T>(
  data: T[],
  columns: TableColumn<T>[],
  columnId: string,
  direction: SortDirection,
): T[] {
  const column = columns.find((item) => item.id === columnId);

  if (!column || column.sortable === false) {
    return data;
  }

  return [...data].sort((a, b) =>
    compareTableValues(
      column.accessor(a),
      column.accessor(b),
      direction,
    ),
  );
}

export function paginateTableData<T>(
  data: T[],
  page: number,
  pageSize: number,
): T[] {
  const safePageSize = Math.max(1, pageSize);
  const startIndex = (page - 1) * safePageSize;

  return data.slice(startIndex, startIndex + safePageSize);
}

export function clampTablePage(
  page: number,
  totalPages: number,
): number {
  if (totalPages === 0) {
    return 1;
  }

  return Math.min(Math.max(1, page), totalPages);
}

export function formatTableDate(
  value: string | Date | null | undefined,
): string {
  if (!value) {
    return "—";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-KE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatTableCurrency(
  amount: number,
  currency = "KES",
): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
