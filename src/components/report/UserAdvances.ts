
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export function useUserAdvances(targetUserId: string, periodStart: Date, periodEnd: Date) {
  const [userAdvances, setUserAdvances] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchUserAdvances = async () => {
      if (!targetUserId) return;
      
      try {
        // Format dates for filtering
        const startDate = periodStart.toISOString();
        const endDate = periodEnd.toISOString();
        
        const { data, error } = await supabase
          .from('avance_bonus')
          .select('*')
          .eq('userid', targetUserId)
          .gte('createdat', startDate)
          .lte('createdat', endDate)
          .order('createdat', { ascending: false });
        
        if (error) throw error;
        
        setUserAdvances(data || []);
      } catch (error) {
        console.error('Error fetching user advances:', error);
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les avances de l'utilisateur"
        });
      }
    };
    
    fetchUserAdvances();
  }, [targetUserId, periodStart, periodEnd, toast]);

  return { userAdvances };
}
