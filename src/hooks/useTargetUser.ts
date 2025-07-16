
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export function useTargetUser() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  // Get userId from URL params (for admins generating reports for other users)
  const userIdParam = searchParams.get('userid');
  const targetUserId = userIdParam || (user?.id || '');
  
  // Get payment info from URL params
  const mobileMoneyParam = searchParams.get('mobileMoney');
  const transferNumberParam = searchParams.get('transferNumber');
  
  const [targetUserName, setTargetUserName] = useState<string | undefined>();
  const [targetUserMatricule, setTargetUserMatricule] = useState<string | undefined>();
  const [userHourlyRate, setUserHourlyRate] = useState<number>(0);

  // Fetch target user details if viewing someone else's report
  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!targetUserId) return;
      
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('first_name, last_name, matricule, hourly_rate')
          .eq('id', targetUserId)
          .single();
          
        if (error) throw error;
        
        if (data) {
          const fullName = data.first_name && data.last_name 
            ? `${data.first_name} ${data.last_name}`
            : data.first_name || 'Utilisateur';
            
          setTargetUserName(fullName);
          setTargetUserMatricule(data.matricule);
          if (data.hourly_rate) {
            setUserHourlyRate(data.hourly_rate);
          }
        }
      } catch (error: any) {
        console.error("Error fetching user details:", error);
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les détails de l'utilisateur"
        });
      }
    };
    
    fetchUserDetails();
  }, [targetUserId, user?.id, toast]);

  return {
    targetUserId,
    mobileMoneyParam,
    transferNumberParam,
    targetUserName,
    targetUserMatricule,
    userHourlyRate
  };
}
