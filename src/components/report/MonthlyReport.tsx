
import { WeekGroup } from "@/utils/weekGrouping";
import { Table, TableBody, TableFooter } from "@/components/ui/table";
import { useAdvances } from "@/hooks/useAdvances";
import { useReportCalculations } from "@/hooks/useReportCalculations";
import { MonthlyFinalSummary } from "@/components/report/MonthlyFinalSummary";
import WeeklyReportTable from "@/components/WeeklyReportTable";
import { WeeklyReportTableHeader } from "@/components/report/WeeklyReportTableHeader";
import { WeeklyReportTableRow } from "@/components/report/WeeklyReportTableRow";
import { Task } from "@/types/Task";
import { EmptyTasksMessage } from "@/components/user-details/tasks/EmptyTasksMessage";

interface MonthlyReportProps {
  loading: boolean;
  weeklyGroups: WeekGroup[];
  periodStart: Date;
  periodEnd: Date;
  monthlyTotalHours: number;
  monthlyTotalAmount: number;
  userAdvances?: any[];
  userHourlyRate?: number;
}

export const MonthlyReport = ({
  loading,
  weeklyGroups,
  periodStart,
  periodEnd,
  monthlyTotalHours,
  monthlyTotalAmount,
  userAdvances = [],
  userHourlyRate = 0,
}: MonthlyReportProps) => {
  const { advances } = useAdvances();
  
  // Récupérer toutes les tâches à partir des groupes hebdomadaires
  const allTasks = weeklyGroups.reduce<Task[]>((acc, group) => [...acc, ...group.tasks], []);
  
  const {
    deductionPercent,
    setDeductionPercent,
    deductionAmount,
    subtotal,
    finalTotal,
    advancesByType
  } = useReportCalculations(allTasks, userAdvances.length > 0 ? userAdvances : advances, periodStart, periodEnd);

  return (
    <div className="space-y-6">
      <div>
        <div className="font-semibold bg-gray-100 px-4 py-2 mb-4 rounded-t-md">
          Détail par semaine
        </div>
        
        {weeklyGroups.length > 0 && (
          <div className="mb-2">
            <Table>
              <WeeklyReportTableHeader />
            </Table>
          </div>
        )}
        
        {weeklyGroups.map((group, idx) => (
          <div key={group.weekLabel} className="mb-4 border border-gray-200 rounded-md overflow-hidden">
            <div className="font-semibold bg-gray-50 px-4 py-2 border-b">
              {group.weekLabel}
            </div>
            <Table>
              <TableBody>
                {group.tasks.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-gray-500">
                      Aucune tâche pour cette période
                    </td>
                  </tr>
                ) : (
                  group.tasks.map((task) => (
                    <WeeklyReportTableRow key={task.id} task={task} />
                  ))
                )}
              </TableBody>
              <TableFooter>
                <tr>
                  <td colSpan={3} className="font-bold text-right pr-4">
                    Total semaine:
                  </td>
                  <td className="font-bold">
                    {group.tasks.reduce((sum, t) => sum + Number(t.hoursworked), 0).toFixed(2)}h
                  </td>
                  <td></td>
                  <td className="font-bold text-right">
                    {/* {group.tasks.reduce((sum, t) => sum + Number(t.hoursworked) * Number(t.hourlyrate), 0).toFixed(2)} Ar */}
                  </td>
                </tr>
              </TableFooter>
            </Table>
          </div>
        ))}
        
        {weeklyGroups.length === 0 && !loading && <EmptyTasksMessage />}
      </div>

      {/* We're no longer rendering MonthlyFinalSummary here - it's now handled in ReportContent */}
    </div>
  );
};
