
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useWeeklyTasks } from "@/hooks/useWeeklyTasks";
import { groupTasksByWeek } from "@/utils/weekGrouping";
import { ReportContainer } from "@/components/report/ReportContainer";
import { useReportPeriod } from "@/hooks/useReportPeriod";
import { useTargetUser } from "@/hooks/useTargetUser";
import { usePaymentInfo } from "@/hooks/usePaymentInfo";
import { useUserAdvances } from "@/components/report/UserAdvances";
import { adminGuard } from "@/utils/adminGuard";

const WeeklyReport = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // Extract period management logic
  const { selectedMonth, selectedMonthIndex, periodStart, periodEnd, handleMonthSelect } = useReportPeriod();
  
  // Extract user targeting logic
  const { 
    targetUserId, 
    mobileMoneyParam,
    transferNumberParam, 
    targetUserName, 
    targetUserMatricule, 
    userHourlyRate 
  } = useTargetUser();
  
  // Extract payment information management
  const { 
    mobileMoneyNumber, 
    paymentTransferNumber, 
    setMobileMoneyNumber, 
    setPaymentTransferNumber 
  } = usePaymentInfo(mobileMoneyParam, transferNumberParam);
  
  // Fetch tasks for the target user
  const { tasks, loading } = useWeeklyTasks(selectedMonth, targetUserId);
  
  // Get advances for the target user and current month
  const { userAdvances } = useUserAdvances(targetUserId, periodStart, periodEnd);
  
  // Group tasks by week for the selected month
  const weeklyGroups = useMemo(
    () => groupTasksByWeek(tasks, selectedMonth),
    [tasks, selectedMonth]
  );

  // Calculate monthly totals
  const monthlyTotalHours = useMemo(
    () => tasks.reduce((sum, t) => sum + Number(t.hoursworked), 0),
    [tasks]
  );
  
  const monthlyTotalAmount = useMemo(
    () => tasks.reduce((sum, t) => sum + Number(t.hoursworked) * Number(t.hourlyrate), 0),
    [tasks]
  );

  // Redirect unauthenticated users
  if (!user && !targetUserId) {
    navigate("/auth/login");
    return null;
  }

  return (
    <ReportContainer
      targetUserName={targetUserName}
      targetUserMatricule={targetUserMatricule}
      selectedMonthIndex={selectedMonthIndex}
      onMonthSelect={handleMonthSelect}
      periodStart={periodStart}
      periodEnd={periodEnd}
      loading={loading}
      tasks={tasks}
      weeklyGroups={weeklyGroups}
      monthlyTotalHours={monthlyTotalHours}
      monthlyTotalAmount={monthlyTotalAmount}
      user={user}
      userHourlyRate={userHourlyRate}
      userAdvances={userAdvances}
      targetUserId={targetUserId}
      mobileMoneyNumber={mobileMoneyNumber}
      paymentTransferNumber={paymentTransferNumber}
      setMobileMoneyNumber={setMobileMoneyNumber}
      setPaymentTransferNumber={setPaymentTransferNumber}
      isReadOnly={!!mobileMoneyParam}
    />
  );
};

export default WeeklyReport;
