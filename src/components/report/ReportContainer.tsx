
import { UserProfileCard } from "@/components/report/UserProfileCard";
import { ReportHeader } from "@/components/report/ReportHeader";
import { ReportContent } from "@/components/report/ReportContent";
import { PaymentInfoSection } from "@/components/report/PaymentInfoSection";
import { PdfExport } from "@/components/report/PdfExport";

interface ReportContainerProps {
  targetUserName?: string;
  targetUserMatricule?: string;
  selectedMonthIndex: number;
  onMonthSelect: (monthIndex: number) => void;
  periodStart: Date;
  periodEnd: Date;
  loading: boolean;
  tasks: any[];
  weeklyGroups: any[];
  monthlyTotalHours: number;
  monthlyTotalAmount: number;
  user: any;
  userHourlyRate: number;
  userAdvances: any[];
  targetUserId: string;
  mobileMoneyNumber: string;
  paymentTransferNumber: string;
  setMobileMoneyNumber: (value: string) => void;
  setPaymentTransferNumber: (value: string) => void;
  isReadOnly: boolean;
}

export function ReportContainer({
  targetUserName,
  targetUserMatricule,
  selectedMonthIndex,
  onMonthSelect,
  periodStart,
  periodEnd,
  loading,
  tasks,
  weeklyGroups,
  monthlyTotalHours,
  monthlyTotalAmount,
  user,
  userHourlyRate,
  userAdvances,
  targetUserId,
  mobileMoneyNumber,
  paymentTransferNumber,
  setMobileMoneyNumber,
  setPaymentTransferNumber,
  isReadOnly
}: ReportContainerProps) {
  // These variables are kept for backwards compatibility but are no longer used with the dropdown
  const goPrevious = () => {};
  const goNext = () => {};

  return (
    <div className="min-h-screen bg-gray-100 print:bg-white">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6 print:shadow-none" id="weekly-report">
            <ReportHeader
              viewMode="mois"
              setViewMode={() => {}}
              periodStart={periodStart}
              periodEnd={periodEnd}
              goPrevious={goPrevious}
              goNext={goNext}
              userName={targetUserName}
              userMatricule={targetUserMatricule}
              onMonthSelect={onMonthSelect}
              selectedMonthIndex={selectedMonthIndex}
            />
            
            {/* Display the target user profile */}
            {targetUserId && <UserProfileCard userId={targetUserId} />}
            
            <ReportContent
              viewMode="mois"
              loading={loading}
              tasks={tasks}
              periodStart={periodStart}
              periodEnd={periodEnd}
              weeklyGroups={weeklyGroups}
              monthlyTotalHours={monthlyTotalHours}
              monthlyTotalAmount={monthlyTotalAmount}
              user={user}
              userHourlyRate={userHourlyRate}
              userAdvances={userAdvances}
            />

            <PaymentInfoSection
              mobileMoneyNumber={mobileMoneyNumber}
              paymentTransferNumber={paymentTransferNumber}
              setMobileMoneyNumber={setMobileMoneyNumber}
              setPaymentTransferNumber={setPaymentTransferNumber}
              readOnly={isReadOnly} // Read-only mode when admin viewing user report
            />
          </div>
          <PdfExport viewMode="mois" periodStart={periodStart} />
        </div>
      </div>
    </div>
  );
}
