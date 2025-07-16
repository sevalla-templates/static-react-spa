
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useUserHourlyRate = (userId: string) => {
  const [userHourlyRate, setUserHourlyRate] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchUserHourlyRate = async () => {
      if (!userId) return;
      
      try {
        setIsLoading(true);
        
        const { data, error } = await supabase
          .from('profiles')
          .select('hourly_rate')
          .eq('id', userId)
          .single();
          
        if (error) throw error;
        
        if (data && data.hourly_rate) {
          setUserHourlyRate(data.hourly_rate);
        }
        
        setError(null);
      } catch (error: any) {
        console.error('Erreur lors du chargement du taux horaire:', error);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUserHourlyRate();
  }, [userId]);

  return { userHourlyRate, isLoading, error };
};
