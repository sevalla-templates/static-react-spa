
import { useState, useMemo } from "react";
import { startOfMonth, endOfMonth, setMonth, getMonth, getYear } from "date-fns";

export function useReportPeriod() {
  // Start with the current month
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const today = new Date();
    return today;
  });
  
  const selectedMonthIndex = useMemo(() => getMonth(selectedMonth), [selectedMonth]);
  
  // Calculate period start (1st day of month) and end (last day of month)
  const periodStart = useMemo(() => startOfMonth(selectedMonth), [selectedMonth]);
  const periodEnd = useMemo(() => endOfMonth(selectedMonth), [selectedMonth]);

  // Handle month selection
  const handleMonthSelect = (monthIndex: number) => {
    const currentDate = new Date();
    const year = getYear(currentDate);
    const newDate = setMonth(new Date(year, 0), monthIndex);
    setSelectedMonth(newDate);
  };

  return {
    selectedMonth,
    selectedMonthIndex,
    periodStart,
    periodEnd,
    handleMonthSelect
  };
}
