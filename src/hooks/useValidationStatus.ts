
import { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export const useValidationStatus = () => {
  const [isValidated, setIsValidated] = useState<boolean | null>(null);
  const [matricule, setMatricule] = useState<string | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const fetchValidationStatus = async () => {
      if (!user) {
        setIsValidated(null);
        setMatricule(null);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("is_validated, matricule")
          .eq("id", user.id)
          .single();

        if (error) {
          console.error("Error fetching validation status:", error);
          setIsValidated(null);
          setMatricule(null);
          toast({
            variant: "destructive",
            title: "Erreur",
            description: "Erreur lors de la vérification du profil utilisateur.",
          });
        } else {
          setIsValidated(data.is_validated);
          setMatricule(data.matricule);
        }
      } catch (error) {
        console.error("Exception when fetching validation status:", error);
        setIsValidated(null);
        setMatricule(null);
      }
    };

    fetchValidationStatus();

    // Configuration du listener de profil pour mettre à jour l'état en temps réel
    const channel = supabase
      .channel('profile-changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'profiles',
          filter: `id=eq.${user?.id}`,
        },
        (payload) => {
          console.log('Profile updated:', payload);
          if (payload.new) {
            setIsValidated(payload.new.is_validated);
            setMatricule(payload.new.matricule);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, toast]);

  return { isValidated, matricule };
};
