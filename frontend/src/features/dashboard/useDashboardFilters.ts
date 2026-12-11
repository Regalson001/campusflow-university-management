import { useMemo, useState } from "react";
import type { DateRange } from "../dashboard.types";
import { getRangeLabel } from "../dashboard.utils";

export function useDashboardFilters() {
  const [range, setRange] = useState<DateRange>("30days");

  const rangeLabel = useMemo(
    () => getRangeLabel(range),
    [range],
  );

  return {
    range,
    setRange,
    rangeLabel,
  };
}
