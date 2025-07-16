
import { useState, useEffect } from "react";
import { useAuth } from "./useAuth";
import { supabase } from "@/integrations/supabase/client";

/**
 * Hook to determine if the current user has administrator privileges
 * @returns boolean indicating if user is an admin
 */
export const useIsAdmin = (): boolean => {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  
  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user) {
        setIsAdmin(false);
        return;
      }
      
      try {
        // Vérification directe dans la table profiles
        const { data, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        
        if (error) {
          console.error("Erreur lors de la vérification du statut admin:", error);
          setIsAdmin(false);
          return;
        }
        
        // Définir le statut admin en fonction du rôle
        setIsAdmin(data?.role === 'admin');
      } catch (error) {
        console.error("Erreur dans la vérification admin:", error);
        setIsAdmin(false);
      }
    };
    
    checkAdminStatus();
  }, [user]);
  
  return isAdmin;
};
