
import { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface UserProfile {
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  profile_photo: string | null;
  matricule: string | null;
  phone_number: string | null;
}

interface UserProfileCardProps {
  user?: User | null;
  userId?: string;
}

export const UserProfileCard = ({ user, userId }: UserProfileCardProps) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const profileId = userId || user?.id;

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!profileId) return;
      
      try {
        setLoadingProfile(true);
        const { data, error } = await supabase
          .from("profiles")
          .select("first_name, last_name, email, profile_photo, matricule, phone_number")
          .eq("id", profileId)
          .single();
        
        if (error) throw error;
        setUserProfile(data);
      } catch (error) {
        console.error("Error fetching user profile:", error);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchUserProfile();
  }, [profileId]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    console.error("Failed to load profile image");
    setImageLoaded(false);
  };

  if (loadingProfile) {
    return (
      <div className="flex items-center space-x-4 mb-6">
        <Skeleton className="h-24 w-24 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[180px]" />
        </div>
      </div>
    );
  }

  return (
    <Card className="mb-6 p-4 bg-gray-50 rounded-lg print:bg-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="h-24 w-24 border rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
          {userProfile?.profile_photo ? (
            <img 
              src={userProfile.profile_photo}
              alt="Profile" 
              className="h-full w-full object-cover"
              onLoad={handleImageLoad}
              onError={handleImageError}
              crossOrigin="anonymous"
            />
          ) : (
            <div className="flex items-center justify-center h-full w-full text-2xl font-semibold bg-gray-200">
              {userProfile?.first_name?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <div className="font-medium text-xl">
            {userProfile?.first_name || ""} {userProfile?.last_name || ""}
          </div>
          <div className="text-sm text-gray-600">
            <span className="font-semibold">Email:</span> {userProfile?.email || user?.email || ""}
          </div>
          {userProfile?.matricule && (
            <div className="text-sm text-gray-600">
              <span className="font-semibold">Matricule:</span> {userProfile.matricule}
            </div>
          )}
          {userProfile?.phone_number && (
            <div className="text-sm text-gray-600">
              <span className="font-semibold">Numéro:</span> {userProfile.phone_number}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
