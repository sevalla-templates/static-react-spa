
import { User } from "@supabase/supabase-js";
import { WeekGroup } from "@/utils/weekGrouping";
import { Task } from "@/types/Task";
import { MonthlyReport } from "@/components/report/MonthlyReport";
import WeeklyReportTable from "@/components/WeeklyReportTable";
import { Skeleton } from "@/components/ui/skeleton";
import { UserProfileCard } from "@/components/report/UserProfileCard";

interface ReportContentProps {
  viewMode: "semaine" | "mois";
  loading: boolean;
  tasks: Task[];
  periodStart: Date;
  periodEnd: Date;
  weeklyGroups: WeekGroup[];
  monthlyTotalHours: number;
  monthlyTotalAmount: number;
  user: User | null;
  userHourlyRate?: number;
  userAdvances?: any[];
}

export const ReportContent = ({
  viewMode,
  loading,
  tasks,
  periodStart,
  periodEnd,
  weeklyGroups,
  monthlyTotalHours,
  monthlyTotalAmount,
  user,
  userHourlyRate = 0,
  userAdvances = [],
}: ReportContentProps) => {
  if (loading) {
    return (
      <div className="space-y-4 py-4">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  return (
    <div className="mt-8">
      {viewMode === "semaine" ? (
        <WeeklyReportTable
          loading={loading}
          tasks={tasks}
          currentWeekStart={periodStart}
          currentWeekEnd={periodEnd}
          totalHours={monthlyTotalHours}
          totalAmount={monthlyTotalAmount}
          userHourlyRate={userHourlyRate}
        />
      ) : (
        <MonthlyReport
          loading={loading}
          weeklyGroups={weeklyGroups}
          periodStart={periodStart}
          periodEnd={periodEnd}
          monthlyTotalHours={monthlyTotalHours}
          monthlyTotalAmount={monthlyTotalAmount}
          userAdvances={userAdvances}
          userHourlyRate={userHourlyRate}
        />
      )}
      
      {/* Final summary section for Monthly view */}
      {viewMode === "mois" && (
        <div className="mt-6">
          <WeeklyReportTable
            loading={loading}
            tasks={tasks}
            currentWeekStart={periodStart}
            currentWeekEnd={periodEnd}
            totalHours={monthlyTotalHours}
            totalAmount={monthlyTotalAmount}
            showOnlyFinalTotals={true}
            userAdvances={userAdvances}
            userHourlyRate={userHourlyRate}
          />
        </div>
      )}
    </div>
  );
};
