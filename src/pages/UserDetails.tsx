
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminPanelContainer from '@/components/admin/AdminPanelContainer';
import { UserDetailsHeader } from '@/components/user-details/UserDetailsHeader';
import { UserDetailsContent } from '@/components/user-details/UserDetailsContent';
import { UserDetailsLoading } from '@/components/user-details/UserDetailsLoading';
import { UserDetailsError } from '@/components/user-details/UserDetailsError';
import { useUserDetails } from '@/hooks/useUserDetails';
import { adminGuard } from '@/utils/adminGuard';
import { toast } from 'sonner';

const UserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [mobileMoneyNumber, setMobileMoneyNumber] = useState("");
  const [paymentTransferNumber, setPaymentTransferNumber] = useState("");
  const [showReportDialog, setShowReportDialog] = useState(false);
  
  const {
    profile,
    tasks,
    advances,
    loading,
    error,
    isAdmin,
    totalTaskHours,
    totalTaskAmount,
    totalAdvanceAmount,
    totalBonusAmount,
    fetchUserData,
    handleAdvanceUpdate,
    handleAdvanceDelete
  } = useUserDetails(id);
  
  // Function to generate report for the user
  const generateReport = () => {
    if (!id) {
      toast.error("ID utilisateur non valide");
      return;
    }
    
    // Make sure the current user is admin
    adminGuard(isAdmin, () => {
      // Include payment info if set
      const queryParams = new URLSearchParams();
      queryParams.append('userid', id);
      
      if (mobileMoneyNumber) {
        queryParams.append('mobileMoney', mobileMoneyNumber);
      }
      
      if (paymentTransferNumber) {
        queryParams.append('transferNumber', paymentTransferNumber);
      }
      
      // Redirect to the weekly report page with the userId parameter
      navigate(`/weekly-report?${queryParams.toString()}`);
    }, "Seul l'administrateur peut générer des rapports");
  };
  
  if (loading) {
    return <UserDetailsLoading />;
  }
  
  if (!profile || !id) {
    return <UserDetailsError />;
  }
  
  return (
    <AdminPanelContainer title={`Détails de l'utilisateur: ${profile.first_name || 'Utilisateur'} ${profile.last_name || ''}`}>
      <UserDetailsHeader 
        firstName={profile.first_name} 
        lastName={profile.last_name} 
      />
      
      <UserDetailsContent 
        profile={profile}
        tasks={tasks}
        advances={advances}
        isAdmin={isAdmin}
        userId={id}
        totalTaskHours={totalTaskHours}
        totalTaskAmount={totalTaskAmount}
        totalAdvanceAmount={totalAdvanceAmount}
        totalBonusAmount={totalBonusAmount}
        handleAdvanceUpdate={handleAdvanceUpdate}
        handleAdvanceDelete={handleAdvanceDelete}
        onTaskUpdate={fetchUserData}
        onProfileUpdate={fetchUserData}
        mobileMoneyNumber={mobileMoneyNumber}
        setMobileMoneyNumber={setMobileMoneyNumber}
        paymentTransferNumber={paymentTransferNumber}
        setPaymentTransferNumber={setPaymentTransferNumber}
        showReportDialog={showReportDialog}
        setShowReportDialog={setShowReportDialog}
        generateReport={generateReport}
      />
    </AdminPanelContainer>
  );
};

export default UserDetails;
