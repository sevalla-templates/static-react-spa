
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useIsAdmin } from '@/hooks/useIsAdmin';

export interface UserProfile {
  id: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role: string;
  is_validated: boolean;
  phone_number?: string;
  profile_photo?: string;
  matricule?: string;
  created_at: string;
  hourly_rate?: number;
}

export const useUserProfile = (userId: string | undefined) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { toast } = useToast();
  const isAdmin = useIsAdmin();

  const fetchProfile = async () => {
    if (!userId) return null;
    
    try {
      setLoading(true);
      
      // Fetch user profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (profileError) throw profileError;
      
      // Get email from auth.users if possible - only for admins
      let combinedProfile = { ...profileData };
      
      if (isAdmin) {
        const { data: authData } = await supabase.auth.admin.getUserById(userId);
        // Combine profile data with email from auth
        combinedProfile = {
          ...profileData,
          email: authData?.user?.email || ' '
          // email: authData?.user?.email || 'Email non disponible'
        };
      }
      
      setProfile(combinedProfile);
      setError(null);
      return combinedProfile;
    } catch (error: any) {
      console.error("Error fetching user profile:", error);
      setError(error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Impossible de récupérer les données du profil",
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchProfile();
    }
  }, [userId, isAdmin]);

  return {
    profile,
    loading,
    error,
    isAdmin,
    fetchProfile
  };
};
