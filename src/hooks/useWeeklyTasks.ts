
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Task } from "@/types/Task";
import { format, startOfMonth, endOfMonth } from "date-fns";

interface UseWeeklyTasksResult {
  tasks: Task[];
  loading: boolean;
  fetchWeeklyTasks: () => void;
  totalHours: number;
  totalAmount: number;
}

export function useWeeklyTasks(selectedDate: Date, userId?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Get the first and last day of the selected month
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);

  const fetchWeeklyTasks = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const startDateStr = format(monthStart, 'yyyy-MM-dd');
      const endDateStr = format(monthEnd, 'yyyy-MM-dd');
      
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("userid", userId)
        .gte("date", startDateStr)
        .lte("date", endDateStr)
        .order("date", { ascending: true });
        
      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error("Erreur lors de la récupération des tâches:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeeklyTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, selectedDate]);

  const totalHours = tasks.reduce((sum, task) => sum + Number(task.hoursworked), 0);
  const totalAmount = tasks.reduce((sum, task) =>
    sum + (Number(task.hoursworked) * Number(task.hourlyrate)), 0);

  return { tasks, loading, fetchWeeklyTasks, totalHours, totalAmount } as UseWeeklyTasksResult;
}
