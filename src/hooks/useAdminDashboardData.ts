
import { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ProfileCount {
  total: number;
  validated: number;
  unvalidated: number;
}

interface TaskSummary {
  totalTasks: number;
  uniqueUsers: number;
}

interface DailyReport {
  date: string;
  hours: number;
  amount: number;
  tasks: number;
}

interface DashboardData {
  profileCount: ProfileCount;
  taskSummary: TaskSummary;
  recentReports: DailyReport[];
  loading: boolean;
}

export const useAdminDashboardData = (): DashboardData => {
  const [profileCount, setProfileCount] = useState<ProfileCount>({ total: 0, validated: 0, unvalidated: 0 });
  const [taskSummary, setTaskSummary] = useState<TaskSummary>({ totalTasks: 0, uniqueUsers: 0 });
  const [loading, setLoading] = useState<boolean>(true);
  const [recentReports, setRecentReports] = useState<DailyReport[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch profile statistics
        const { data: profiles, error: profilesError } = await supabase
          .from("profiles")
          .select("id, is_validated");
        
        if (profilesError) throw profilesError;
        
        const profileStats = {
          total: profiles?.length || 0,
          validated: profiles?.filter(p => p.is_validated).length || 0,
          unvalidated: profiles?.filter(p => !p.is_validated).length || 0
        };
        setProfileCount(profileStats);
        
        // Fetch task statistics
        const { data: tasks, error: tasksError } = await supabase
          .from("tasks")
          .select("id, userid, date, company, hoursworked, hourlyrate")
          .order("date", { ascending: false });
        
        if (tasksError) throw tasksError;
        
        // Calculate task statistics
        const taskStats = {
          totalTasks: tasks?.length || 0,
          uniqueUsers: tasks ? new Set(tasks.map(t => t.userid)).size : 0
        };
        setTaskSummary(taskStats);
        
        // Prepare recent reports data
        // Grouping tasks by date for "reports"
        const reportsMap = new Map();
        tasks?.forEach(task => {
          const dateKey = task.date;
          if (!reportsMap.has(dateKey)) {
            reportsMap.set(dateKey, { 
              date: dateKey,
              hours: 0,
              amount: 0,
              tasks: 0
            });
          }
          
          const report = reportsMap.get(dateKey);
          report.hours += Number(task.hoursworked) || 0;
          report.amount += (Number(task.hoursworked) * Number(task.hourlyrate)) || 0;
          report.tasks += 1;
        });
        
        // Get recent reports (last 5)
        const sortedReports = Array.from(reportsMap.values())
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 5);
        
        setRecentReports(sortedReports);
      } catch (error: any) {
        console.error("Error fetching dashboard data:", error.message);
        toast({
          variant: "destructive",
          title: "Erreur",
          description: "Impossible de récupérer les données du tableau de bord"
        });
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [toast]);

  return { profileCount, taskSummary, recentReports, loading };
};
