import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useIsAdmin } from '@/hooks/useIsAdmin';
const Profile = () => {
  const {
    user
  } = useAuth();
  const {
    id
  } = useParams();
  const isAdmin = useIsAdmin();
  const [profileId, setProfileId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isReadOnly, setIsReadOnly] = useState(false);
  useEffect(() => {
    // If we're accessing another user's profile via ID param
    if (id) {
      // Only allow admins to view other profiles
      if (isAdmin) {
        setProfileId(id);
        setIsReadOnly(true); // Admin viewing other profile is read-only
      } else {
        // Non-admin trying to access other profile, redirect to own profile
        setProfileId(user?.id || '');
      }
    } else {
      // No ID param means viewing own profile
      setProfileId(user?.id || '');
    }
    setIsLoading(false);
  }, [user, id, isAdmin]);
  if (isLoading) {
    return <div className="text-center p-8">Chargement...</div>;
  }
  return <div className="container mx-auto p-8 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">
        {isReadOnly ? 'Visualisation du Profil' : 'Mon Profil'}
      </h1>
      <ProfileForm userId={profileId} readOnly={isReadOnly} />
    </div>;
};
export default Profile;