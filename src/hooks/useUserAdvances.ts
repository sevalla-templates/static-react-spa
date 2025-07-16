
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Advance } from '@/types/Advance';
import { useToast } from '@/hooks/use-toast';
import { useIsAdmin } from '@/hooks/useIsAdmin';

export const useUserAdvances = (userId: string | undefined) => {
  const [advances, setAdvances] = useState<Advance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { toast } = useToast();
  const isAdmin = useIsAdmin();
  
  // Calculate advance statistics
  const totalAdvanceAmount = advances
    .filter(advance => advance.type === 'avance')
    .reduce((sum, advance) => sum + Number(advance.valeur), 0);
    
  const totalBonusAmount = advances
    .filter(advance => advance.type !== 'avance')
    .reduce((sum, advance) => sum + Number(advance.valeur), 0);

  const fetchAdvances = async () => {
    if (!userId) return;
    
    try {
      setLoading(true);
      
      // Fetch user advances/bonus with improved sorting
      const { data: advancesData, error: advancesError } = await supabase
        .from('avance_bonus')
        .select('*')
        .eq('userid', userId)
        .order('createdat', { ascending: false });
        
      if (advancesError) {
        console.error("Error fetching advances:", advancesError);
        throw advancesError;
      }
      
      setAdvances(advancesData || []);
      setError(null);
    } catch (error: any) {
      console.error("Error fetching user advances:", error);
      setError(error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Impossible de récupérer les avances et bonus de l'utilisateur",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdvanceUpdate = async (advanceId: string, newData: Partial<Advance>) => {
    if (!isAdmin) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Seuls les administrateurs peuvent modifier les avances",
      });
      return;
    }
    
    try {
      const { error } = await supabase
        .from('avance_bonus')
        .update(newData)
        .eq('id', advanceId);
        
      if (error) throw error;
      
      // Refresh advances data
      await fetchAdvances();
      
      toast({
        title: "Succès",
        description: "L'avance/bonus a été modifié avec succès",
      });
      
    } catch (error: any) {
      console.error("Error updating advance:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Une erreur s'est produite lors de la modification",
      });
    }
  };
  
  const handleAdvanceDelete = async (advanceId: string) => {
    if (!isAdmin) {
      toast({
        variant: "destructive", 
        title: "Erreur",
        description: "Seuls les administrateurs peuvent supprimer les avances",
      });
      return;
    }
    
    try {
      const { error } = await supabase
        .from('avance_bonus')
        .delete()
        .eq('id', advanceId);
        
      if (error) throw error;
      
      // Remove the deleted advance from state
      setAdvances(advances.filter(adv => adv.id !== advanceId));
      
      toast({
        title: "Succès",
        description: "L'avance/bonus a été supprimé avec succès",
      });
      
    } catch (error: any) {
      console.error("Error deleting advance:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Une erreur s'est produite lors de la suppression",
      });
    }
  };

  useEffect(() => {
    if (userId) {
      fetchAdvances();
    }
  }, [userId]);

  return {
    advances,
    totalAdvanceAmount,
    totalBonusAmount,
    loading,
    error,
    handleAdvanceUpdate,
    handleAdvanceDelete,
    fetchAdvances
  };
};
