
import { Task } from "@/types/Task";
import {
  Table,
  TableBody,
  TableFooter,
} from "@/components/ui/table";
import { WeeklyReportTableHeader } from "@/components/report/WeeklyReportTableHeader";
import { WeeklyReportTableRow } from "@/components/report/WeeklyReportTableRow";
import { useAdvances } from "@/hooks/useAdvances";
import { useAdvancePermissions } from "@/hooks/useAdvancePermissions";
import { ReportTableState } from "@/components/report/ReportTableState";
import { TotalsDisplay } from "@/components/report/TotalsDisplay";
import { AdvancesDisplay } from "@/components/report/AdvancesDisplay";
import { MonthlyFinalSummary } from "@/components/report/MonthlyFinalSummary";
import { useReportCalculations } from "@/hooks/useReportCalculations";

interface WeeklyReportTableProps {
  loading: boolean;
  tasks: Task[];
  currentWeekStart: Date;
  currentWeekEnd: Date;
  totalHours: number;
  totalAmount: number;
  showFinalTotals?: boolean;
  showOnlyFinalTotals?: boolean;
  showOnlyWeeklySubtotal?: boolean;
  showTableHeader?: boolean;
  userAdvances?: any[];
  userHourlyRate?: number;
}

export default function WeeklyReportTable({
  loading,
  tasks,
  currentWeekStart,
  currentWeekEnd,
  totalHours,
  totalAmount,
  showFinalTotals = true,
  showOnlyFinalTotals = false,
  showOnlyWeeklySubtotal = false,
  showTableHeader = true,
  userAdvances = [],
  userHourlyRate = 0,
}: WeeklyReportTableProps) {
  const { advances, isLoading } = useAdvances();
  const { isAdmin } = useAdvancePermissions();
  
  const {
    deductionPercent,
    setDeductionPercent,
    weeklyAdvances,
    subtotal,
    deductionAmount,
    finalTotal,
    advancesByType
  } = useReportCalculations(
    tasks, 
    userAdvances.length > 0 ? userAdvances : advances, 
    currentWeekStart, 
    currentWeekEnd
  );

  // Show only monthly final summary
  if (showOnlyFinalTotals) {
    return (
      <MonthlyFinalSummary
        totalHours={totalHours}
        totalAmount={totalAmount}
        deductionPercent={deductionPercent}
        setDeductionPercent={setDeductionPercent}
        deductionAmount={deductionAmount}
        subtotal={subtotal}
        finalTotal={finalTotal}
        isAdmin={isAdmin}
        advancesByType={advancesByType}
        userHourlyRate={userHourlyRate}
      />
    );
  }

  // Show only weekly subtotal (for the monthly view)
  if (showOnlyWeeklySubtotal) {
    return (
      <Table>
        <TableFooter>
          <TotalsDisplay
            totalHours={totalHours}
            totalAmount={totalAmount}
            deductionPercent={deductionPercent}
            setDeductionPercent={setDeductionPercent}
            deductionAmount={deductionAmount}
            subtotal={subtotal}
            finalTotal={finalTotal}
            isAdmin={isAdmin}
            showOnlyWeeklySubtotal={true}
          />
        </TableFooter>
      </Table>
    );
  }

  return (
    <Table>
      {showTableHeader && <WeeklyReportTableHeader />}
      <TableBody>
        <ReportTableState loading={loading} isEmpty={tasks.length === 0} />
        {!loading && tasks.length > 0 && tasks.map((task) => (
          <WeeklyReportTableRow key={task.id} task={task} />
        ))}
      </TableBody>
      {showFinalTotals && (
        <TableFooter>
          <TotalsDisplay
            totalHours={totalHours}
            totalAmount={totalAmount}
            deductionPercent={deductionPercent}
            setDeductionPercent={setDeductionPercent}
            deductionAmount={deductionAmount}
            subtotal={subtotal}
            finalTotal={finalTotal}
            isAdmin={isAdmin}
            averageHourlyRate={userHourlyRate || undefined}
          />
          
          <AdvancesDisplay 
            weeklyAdvances={weeklyAdvances}
            advancesByType={advancesByType}
          />
        </TableFooter>
      )}
    </Table>
  );
}
