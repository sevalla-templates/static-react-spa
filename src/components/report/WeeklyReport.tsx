
import { Task } from "@/types/Task";
import WeeklyReportTable from "@/components/WeeklyReportTable";
import { User } from "@supabase/supabase-js";
import { Advance } from "@/types/Advance";

interface WeeklyReportProps {
  loading: boolean;
  tasks: Task[];
  periodStart: Date;
  periodEnd: Date;
  totalHours: number;
  totalAmount: number;
  user: User | null;
  advances?: Advance[];
}

export const WeeklyReport = ({
  loading,
  tasks,
  periodStart,
  periodEnd,
  totalHours,
  totalAmount,
  user,
  advances,
}: WeeklyReportProps) => {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden">
      <WeeklyReportTable
        loading={loading}
        tasks={tasks}
        currentWeekStart={periodStart}
        currentWeekEnd={periodEnd}
        totalHours={totalHours}
        totalAmount={totalAmount}
        showFinalTotals={true}
      />
    </div>
  );
};
