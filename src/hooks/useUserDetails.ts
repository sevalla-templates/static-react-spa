
import { useState } from 'react';
import { useUserProfile, UserProfile } from '@/hooks/useUserProfile';
import { useUserTasks } from '@/hooks/useUserTasks';
import { useUserAdvances } from '@/hooks/useUserAdvances';

export type { UserProfile } from '@/hooks/useUserProfile';

export const useUserDetails = (userId: string | undefined) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const {
    profile,
    loading: profileLoading,
    error: profileError,
    isAdmin,
    fetchProfile
  } = useUserProfile(userId);

  const {
    tasks,
    totalTaskHours,
    totalTaskAmount,
    loading: tasksLoading,
    error: tasksError,
    fetchTasks
  } = useUserTasks(userId);

  const {
    advances,
    totalAdvanceAmount,
    totalBonusAmount,
    loading: advancesLoading,
    error: advancesError,
    handleAdvanceUpdate,
    handleAdvanceDelete,
    fetchAdvances
  } = useUserAdvances(userId);

  // Set overall loading state based on all data fetches
  const isLoading = profileLoading || tasksLoading || advancesLoading;
  
  // Set overall error based on any data fetch error
  const dataError = profileError || tasksError || advancesError;

  // Combined fetch function for all data
  const fetchUserData = async () => {
    setLoading(true);
    
    try {
      if (userId) {
        await Promise.all([
          fetchProfile(),
          fetchTasks(),
          fetchAdvances()
        ]);
      }
      
      setError(null);
    } catch (err: any) {
      console.error("Error in fetchUserData:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    // Profile data
    profile,
    
    // Task data
    tasks,
    totalTaskHours,
    totalTaskAmount,
    
    // Advance/bonus data
    advances,
    totalAdvanceAmount,
    totalBonusAmount,
    
    // Status flags
    loading: isLoading,
    error: dataError || error,
    isAdmin,
    
    // Actions
    fetchUserData,
    handleAdvanceUpdate,
    handleAdvanceDelete
  };
};
