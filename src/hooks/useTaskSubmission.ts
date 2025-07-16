
import { useState } from 'react';
import { TaskFormValues } from '@/validation/taskSchema';
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Swal from 'sweetalert2';
import { toast } from "sonner";

export const useTaskSubmission = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const { toast: shadcnToast } = useToast();

  const submitTask = async (data: TaskFormValues, resetForm: () => void) => {
    if (!user) return;
    
    setIsSubmitting(true);
    try {
      const formattedDate = format(data.date, 'yyyy-MM-dd');
      
      // Get the hourly rate from the user's profile if not provided in the form
      let hourlyRate = data.hourlyRate;
      if (hourlyRate === undefined) {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('hourly_rate')
          .eq('id', user.id)
          .single();
          
        if (profileError) throw profileError;
        hourlyRate = profileData?.hourly_rate || 0;
      }
      
      const { error } = await supabase
        .from('tasks')
        .insert({
          userid: user.id,
          date: formattedDate,
          company: data.company,
          description: data.description,
          hoursworked: data.hoursWorked,
          hourlyrate: hourlyRate,
          observations: data.observations || null,
        });

      if (error) throw error;

      // Reset form before showing notifications to ensure UI clears immediately
      resetForm();

      // Show success notifications
      toast("Tâche ajoutée avec succès");
      
      // Show confirmation modal after form reset
      await Swal.fire({
        title: 'Tâche ajoutée !',
        text: 'La tâche a été enregistrée avec succès',
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6'
      });
      
    } catch (error: any) {
      Swal.fire({
        title: 'Erreur',
        text: 'Une erreur est survenue lors de l\'ajout de la tâche',
        icon: 'error',
        confirmButtonText: 'OK',
        confirmButtonColor: '#d33'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    submitTask
  };
};
