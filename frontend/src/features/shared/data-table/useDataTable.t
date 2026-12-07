
import { useMemo, useState } from "react";
import type {
  TableSort,
  UseDataTableOptions,
} from "./table.types";
import {
  clampTablePage,
  filterTableData,
  paginateTableData,
  sortTableData,
} from "./table.utils";

export function useDataTable<T>({
  data,
  columns,
  initialPageSize = 10,
  searchable = true,
}: UseDataTableOptions<T>) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [sort, setSort] = useState<TableSort | null>(null);

  const filteredData = useMemo(() => {
    if (!searchable) return data;

    return filterTableData(data, columns, search);
  }, [data, columns, search, searchable]);

  const sortedData = useMemo(() => {
    if (!sort) return filteredData;

    return sortTableData(
      filteredData,
      columns,
      sort.columnId,
      sort.direction,
    );
  }, [filteredData, columns, sort]);

  const totalItems = sortedData.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const currentPage = clampTablePage(page, totalPages);

  const visibleData = useMemo(
    () => paginateTableData(sortedData, currentPage, pageSize),
    [sortedData, currentPage, pageSize],
  );

  const startIndex =
    totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const endIndex = Math.min(currentPage * pageSize, totalItems);

  function updateSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function updatePageSize(value: number) {
    setPageSize(Math.max(1, value));
    setPage(1);
  }

  function toggleSort(columnId: string) {
    setSort((current) => {
      if (!current || current.columnId !== columnId) {
        return { columnId, direction: "asc" };
      }

      if (current.direction === "asc") {
        return { columnId, direction: "desc" };
      }

      return null;
    });

    setPage(1);
  }

  function resetTable() {
    setSearch("");
    setPage(1);
    setPageSize(initialPageSize);
    setSort(null);
  }

  return {
    search,
    page: currentPage,
    pageSize,
    sort,
    filteredData,
    sortedData,
    visibleData,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    setSearch: updateSearch,
    setPage,
    setPageSize: updatePageSize,
    toggleSort,
    resetTable,
    canPreviousPage: currentPage > 1,
    canNextPage: currentPage < totalPages,
    previousPage: () => setPage((current) => Math.max(1, current - 1)),
    nextPage: () =>
      setPage((current) =>
        Math.min(totalPages || 1, current + 1),
      ),
    firstPage: () => setPage(1),
    lastPage: () => setPage(Math.max(1, totalPages)),
  };
}
