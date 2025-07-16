
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Session, User } from '@supabase/supabase-js';
import { useToast } from '@/hooks/use-toast';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    // Set up auth state listener first
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Check for existing session after listener is set
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // const signIn = async (email: string, password: string) => {
  //   try {
  //     const { error } = await supabase.auth.signInWithPassword({ email, password });
  //     if (error) throw error;
  //     navigate('/');
  //     toast({
  //       title: "Connexion réussie",
  //       description: "Bienvenue sur votre espace membre",
  //     });
  //   } catch (error: any) {
  //     toast({
  //       variant: "destructive",
  //       title: "Erreur de connexion",
  //       description: error.message,
  //     });
  //   }
  // };
  const signIn = async (email: string, password: string) => {
    try {
      const { data: signInData, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
  
      const user = signInData.user;
      if (user) {
        // Vérifie si le profil existe déjà
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id, email')
          .eq('id', user.id)
          .single();
  
        // Crée ou met à jour le profil si nécessaire
        if (profileError || !profile || !profile.email) {
          await supabase.from('profiles').upsert({
            id: user.id,
            email: user.email,
          });
        }
      }
  
      navigate('/');
      toast({
        title: "Connexion réussie",
        description: "Bienvenue sur votre espace membre",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur de connexion",
        description: error.message,
      });
      throw error; // utile si le composant veut gérer ça aussi
    }
  };
  

  const signUp = async (email: string, password: string) => {
    try {
      const { data: signUpData, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
  
      const user = signUpData.user;
      if (user) {
        await supabase.from('profiles').upsert({
          id: user.id,
          email: user.email,
        });
      }
  
      toast({
        title: "Inscription réussie",
        description: "Votre compte a été créé avec succès",
      });
      navigate('/auth/login');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur d'inscription",
        description: error.message,
      });
      throw error;
    }
  };
  

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        variant: "destructive",
        title: "Erreur lors de la déconnexion",
        description: error.message,
      });
      return;
    }
    navigate('/auth/login');
    toast({
      title: "Déconnexion réussie",
      description: "À bientôt !",
    });
  };

  return {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
  };
}
