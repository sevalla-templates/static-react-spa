
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { UserProfile } from '@/components/user-details/UserProfile';
import { UserTasksList } from '@/components/user-details/UserTasksList';
import { UserAdvancesBonus } from '@/components/user-details/UserAdvancesBonus';
import { Calendar, FileText, User } from 'lucide-react';
import { Task } from '@/types/Task';
import { Advance } from '@/types/Advance';
import { UserProfile as UserProfileType } from '@/hooks/useUserDetails';
import { HourlyRateForm } from '@/components/user-details/HourlyRateForm';

interface UserDetailsContentProps {
  profile: UserProfileType;
  tasks: Task[];
  advances: Advance[];
  isAdmin: boolean;
  userId: string;
  totalTaskHours: number;
  totalTaskAmount: number;
  totalAdvanceAmount: number;
  totalBonusAmount: number;
  handleAdvanceUpdate: (advanceId: string, newData: Partial<Advance>) => Promise<void>;
  handleAdvanceDelete: (advanceId: string) => Promise<void>;
  onTaskUpdate: () => void;
  onProfileUpdate?: () => void;
  // New props for report generation
  mobileMoneyNumber: string;
  setMobileMoneyNumber: (value: string) => void;
  paymentTransferNumber: string;
  setPaymentTransferNumber: (value: string) => void;
  showReportDialog: boolean;
  setShowReportDialog: (show: boolean) => void;
  generateReport: () => void;
}

export const UserDetailsContent: React.FC<UserDetailsContentProps> = ({
  profile,
  tasks,
  advances,
  isAdmin,
  userId,
  totalTaskHours,
  totalTaskAmount,
  totalAdvanceAmount,
  totalBonusAmount,
  handleAdvanceUpdate,
  handleAdvanceDelete,
  onTaskUpdate,
  onProfileUpdate,
  // New props
  mobileMoneyNumber,
  setMobileMoneyNumber,
  paymentTransferNumber,
  setPaymentTransferNumber,
  showReportDialog,
  setShowReportDialog,
  generateReport
}) => {
  const statistics = {
    totalTaskHours,
    totalTaskAmount,
    totalAdvanceAmount,
    totalBonusAmount,
    tasksCount: tasks.length
  };

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="md:w-1/4">
        <UserProfile 
          profile={profile}
          isAdmin={isAdmin}
          statistics={statistics}
          showReportDialog={showReportDialog}
          setShowReportDialog={setShowReportDialog}
          mobileMoneyNumber={mobileMoneyNumber}
          setMobileMoneyNumber={setMobileMoneyNumber}
          paymentTransferNumber={paymentTransferNumber}
          setPaymentTransferNumber={setPaymentTransferNumber}
          generateReport={generateReport}
        />
      </div>
      
      <div className="md:w-3/4">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="profile">
              <User className="mr-2 h-4 w-4" /> Profil
            </TabsTrigger>
            <TabsTrigger value="tasks">
              <FileText className="mr-2 h-4 w-4" /> Tâches ({tasks.length})
            </TabsTrigger>
            <TabsTrigger value="advances">
              <Calendar className="mr-2 h-4 w-4" /> Avances/Bonus ({advances.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile" className="mt-4 space-y-6">
            {isAdmin && (
              <HourlyRateForm 
                userId={userId}
                currentRate={profile.hourly_rate}
                onUpdate={onProfileUpdate}
              />
            )}
            <ProfileForm userId={userId} readOnly={true} />
          </TabsContent>
          
          <TabsContent value="tasks" className="mt-4">
            <UserTasksList 
              tasks={tasks}
              totalTaskHours={totalTaskHours}
              totalTaskAmount={totalTaskAmount}
              isAdmin={isAdmin}
              userId={userId}
              onTaskUpdate={onTaskUpdate}
            />
          </TabsContent>
          
          <TabsContent value="advances" className="mt-4">
            <UserAdvancesBonus
              advances={advances}
              userId={userId}
              isAdmin={isAdmin}
              totalAdvanceAmount={totalAdvanceAmount}
              totalBonusAmount={totalBonusAmount}
              handleAdvanceUpdate={handleAdvanceUpdate}
              handleAdvanceDelete={handleAdvanceDelete}
              onRefresh={onProfileUpdate}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
