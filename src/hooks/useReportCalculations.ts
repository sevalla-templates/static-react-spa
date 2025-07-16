
import { useState, useMemo, useEffect } from "react";
import { Advance } from "@/types/Advance";
import { Task } from "@/types/Task";

export function useReportCalculations(tasks: Task[], advances: Advance[] | undefined, currentWeekStart: Date, currentWeekEnd: Date) {
  const [deductionPercent, setDeductionPercent] = useState(5);
  
  const totalHours = useMemo(
    () => tasks.reduce((sum, t) => sum + Number(t.hoursworked), 0),
    [tasks]
  );
  
  const totalAmount = useMemo(
    () => tasks.reduce((sum, t) => sum + Number(t.hoursworked) * Number(t.hourlyrate), 0),
    [tasks]
  );

  const weeklyAdvances = useMemo(() => {
    return advances?.filter(advance => {
      const advanceDate = new Date(advance.createdat);
      return advanceDate >= currentWeekStart && advanceDate <= currentWeekEnd;
    }) || [];
  }, [advances, currentWeekStart, currentWeekEnd]);

  // Calculate total advances
  const totalAdvances = useMemo(() => {
    return weeklyAdvances.reduce((sum, advance) => {
      if (advance.type === 'avance') return sum - advance.valeur;
      return sum + advance.valeur;
    }, 0);
  }, [weeklyAdvances]);

  // Calculate deduction FIRST on the total amount only (before applying advances)
  const deductionAmount = useMemo(() => {
    const exactAmount = (totalAmount * deductionPercent) / 100;
    return parseFloat(exactAmount.toFixed(2));
  }, [totalAmount, deductionPercent]);
  
  // Calculate subtotal after deduction
  const subtotal = useMemo(() => totalAmount - deductionAmount, [totalAmount, deductionAmount]);
  
  // Calculate final total after deduction and advances
  const finalTotal = useMemo(() => subtotal + totalAdvances, [subtotal, totalAdvances]);

  // Debug logging to check values
  useEffect(() => {
    console.log("Report Calculation Values:", {
      totalAmount,
      deductionPercent,
      deductionAmount,
      subtotal,
      totalAdvances,
      finalTotal,
      tasksLength: tasks.length
    });
  }, [totalAmount, deductionPercent, subtotal, deductionAmount, totalAdvances, finalTotal, tasks]);

  // Group advances by type for better display
  const advancesByType = useMemo(() => {
    const result: Record<string, Advance[]> = {};
    weeklyAdvances.forEach(advance => {
      if (!result[advance.type]) {
        result[advance.type] = [];
      }
      result[advance.type].push(advance);
    });
    return result;
  }, [weeklyAdvances]);

  return {
    deductionPercent,
    setDeductionPercent,
    totalHours,
    totalAmount,
    weeklyAdvances,
    totalAdvances,
    subtotal,
    deductionAmount,
    finalTotal,
    advancesByType
  };
}
