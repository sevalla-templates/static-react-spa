
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useSupabaseOperation } from "@/hooks/useSupabaseOperation";

interface ProfileFormValues {
  first_name: string;
  last_name: string;
  phone_number: string;
  hourly_rate: number;
  profile_photo?: File | null;
}

export function useProfileForm(userId?: string) {
  const { user } = useAuth();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { execute, isLoading: isOperationLoading } = useSupabaseOperation();
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [initialHourlyRate, setInitialHourlyRate] = useState<number>(0);
  const profileId = userId || user?.id;

  const form = useForm<ProfileFormValues>({
    defaultValues: {
      first_name: "",
      last_name: "",
      phone_number: "",
      hourly_rate: 0,
      profile_photo: null
    },
  });

  // Fetch user profile data when component mounts
  useEffect(() => {
    const fetchProfileData = async () => {
      if (!profileId) return;

      try {
        setIsLoadingProfile(true);
        const { data, error } = await supabase
          .from("profiles")
          .select("first_name, last_name, phone_number, profile_photo, hourly_rate")
          .eq("id", profileId)
          .single();

        if (error) throw error;

        if (data) {
          // Store the initial hourly rate for comparison later
          setInitialHourlyRate(data.hourly_rate || 0);
          
          // Set the form values
          form.reset({
            first_name: data.first_name || "",
            last_name: data.last_name || "",
            phone_number: data.phone_number || "",
            hourly_rate: data.hourly_rate || 0,
          });

          // Set the preview URL if the user has a profile photo
          if (data.profile_photo) {
            setPreviewUrl(data.profile_photo);
          }
        }
      } catch (error: any) {
        toast.error("Erreur lors du chargement du profil", {
          description: error.message
        });
      } finally {
        setIsLoadingProfile(false);
      }
    };

    fetchProfileData();
  }, [profileId, form]);

  // Function to update task hourly rates when the profile hourly rate is changed
  const updateTaskHourlyRates = async (userId: string, newHourlyRate: number) => {
    try {
      console.log("Updating task hourly rates for user", userId, "to", newHourlyRate);
      const { data, error } = await supabase
        .from('tasks')
        .update({ hourlyrate: newHourlyRate })
        .eq('userid', userId);
        
      if (error) throw error;
      
      console.log("Task hourly rates updated successfully");
      return true;
    } catch (error) {
      console.error("Error updating task hourly rates:", error);
      return false;
    }
  };

  const onSubmit = async (data: ProfileFormValues) => {
    if (!profileId) {
      toast.error("Vous devez être connecté pour mettre à jour votre profil");
      return;
    }

    await execute(
      async () => {
        let profile_photo_url = previewUrl;
        
        if (data.profile_photo) {
          const file = data.profile_photo;
          const fileExt = file.name.split('.').pop();
          const fileName = `${profileId}-${Date.now()}.${fileExt}`;

          console.log("Starting file upload to Supabase storage...");
          
          // Upload the file to Supabase storage
          const { error: uploadError, data: uploadData } = await supabase.storage
            .from('profiles')
            .upload(fileName, file, {
              upsert: true,
              contentType: file.type
            });

          if (uploadError) {
            console.error("Upload error:", uploadError);
            throw uploadError;
          }

          console.log("File upload successful:", uploadData);

          if (uploadData) {
            const { data: { publicUrl } } = supabase.storage
              .from('profiles')
              .getPublicUrl(fileName);
            
            profile_photo_url = publicUrl;
            console.log("Public URL generated:", profile_photo_url);
          }
        }

        // Check if hourly rate has changed
        const hourlyRateChanged = initialHourlyRate !== data.hourly_rate;

        // Update profile
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            first_name: data.first_name,
            last_name: data.last_name,
            phone_number: data.phone_number,
            hourly_rate: data.hourly_rate,
            ...(profile_photo_url && { profile_photo: profile_photo_url }),
          })
          .eq('id', profileId);

        if (updateError) {
          console.error("Profile update error:", updateError);
          throw updateError;
        }

        // If hourly rate changed, update all tasks for this user
        if (hourlyRateChanged) {
          await updateTaskHourlyRates(profileId, data.hourly_rate);
          // Update the initialHourlyRate for future comparisons
          setInitialHourlyRate(data.hourly_rate);
        }

        return { success: true };
      },
      "Profil mis à jour avec succès"
    );
  };

  // Check if we're loading anything
  const isSubmitting = isOperationLoading;

  return {
    form,
    previewUrl,
    setPreviewUrl,
    isLoadingProfile,
    isSubmitting,
    onSubmit,
    user
  };
}
