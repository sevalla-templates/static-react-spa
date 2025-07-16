
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Task } from '@/types/Task';
import { useToast } from '@/hooks/use-toast';

export const useUserTasks = (userId: string | undefined) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { toast } = useToast();
  
  // Calculate task statistics
  const totalTaskHours = tasks.reduce((sum, task) => sum + Number(task.hoursworked), 0);
  const totalTaskAmount = tasks.reduce((sum, task) => sum + Number(task.hoursworked) * Number(task.hourlyrate), 0);

  const fetchTasks = async () => {
    if (!userId) return;
    
    try {
      setLoading(true);
      
      // Fetch user tasks with improved sorting
      const { data: tasksData, error: tasksError } = await supabase
        .from('tasks')
        .select('*')
        .eq('userid', userId)
        .order('date', { ascending: false });
        
      if (tasksError) throw tasksError;
      setTasks(tasksData || []);
      setError(null);
    } catch (error: any) {
      console.error("Error fetching user tasks:", error);
      setError(error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Impossible de récupérer les tâches de l'utilisateur",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchTasks();
    }
  }, [userId]);

  return {
    tasks,
    totalTaskHours,
    totalTaskAmount,
    loading,
    error,
    fetchTasks
  };
};
