
import { useState, useEffect, useMemo } from 'react';
import Swal from 'sweetalert2';
import { isSameMonth } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Task } from "@/types/Task";
import { EditTaskDialog } from "./task/EditTaskDialog";
import { useTasks } from "@/hooks/use-tasks";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { groupTasksByWeek } from "@/utils/weekGrouping";
import { BackupRestorePanel } from "./backup/BackupRestorePanel";
import { MonthSelector } from "./task-list/MonthSelector";
import { DebugInfo } from "./task-list/DebugInfo";
import { TaskGroupsDisplay } from "./task-list/TaskGroupsDisplay";

export default function TaskList() {
  const { tasks, loading, deleteTask, updateTask } = useTasks();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const { user } = useAuth();
  const [defaultHourlyRate, setDefaultHourlyRate] = useState<number>(0);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  
  const [formValues, setFormValues] = useState({
    date: '',
    description: '',
    observations: '',
    company: '',
    hoursworked: '',
    hourlyrate: '',
  });

  // Filtrer les tâches par le mois sélectionné
  const filteredTasks = useMemo(() => {
    const filtered = tasks.filter(task => {
      const taskDate = new Date(task.date);
      return isSameMonth(taskDate, selectedMonth);
    });
    
    // Debug logging to help identify the issue
    console.log('Total tasks:', tasks.length);
    console.log('Filtered tasks for month:', filtered.length);
    
    return filtered;
  }, [tasks, selectedMonth]);

  // Grouper les tâches par semaine
  const weeklyGroups = useMemo(() => {
    const groups = groupTasksByWeek(filteredTasks, selectedMonth);
    
    // Debug logging for week groups
    console.log('Weekly groups:', groups.length);
    
    return groups;
  }, [filteredTasks, selectedMonth]);

  // Charger le taux horaire du profil utilisateur
  useEffect(() => {
    const fetchUserHourlyRate = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('hourly_rate')
          .eq('id', user.id)
          .single();
          
        if (error) throw error;
        
        if (data && data.hourly_rate) {
          setDefaultHourlyRate(data.hourly_rate);
        }
      } catch (error) {
        console.error('Erreur lors du chargement du taux horaire:', error);
      }
    };
    
    fetchUserHourlyRate();
  }, [user]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setFormValues({
      date: task.date.split('T')[0],
      description: task.description,
      observations: task.observations || '',
      company: task.company,
      hoursworked: String(task.hoursworked),
      hourlyrate: String(task.hourlyrate || defaultHourlyRate),
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateTask = async () => {
    if (!editingTask) return;

    try {
      const updatedTask = {
        date: formValues.date,
        description: formValues.description,
        observations: formValues.observations || null,
        company: formValues.company,
        hoursworked: parseFloat(formValues.hoursworked),
        hourlyrate: parseFloat(formValues.hourlyrate || String(defaultHourlyRate)),
      };

      const success = await updateTask(editingTask.id, updatedTask);

      if (success) {
        setIsEditDialogOpen(false);
        Swal.fire(
          'Modifié !',
          'La tâche a été modifiée avec succès.',
          'success'
        );
      } else {
        Swal.fire(
          'Erreur',
          'Impossible de modifier la tâche',
          'error'
        );
      }
    } catch (error: any) {
      Swal.fire(
        'Erreur',
        'Impossible de modifier la tâche',
        'error'
      );
    }
  };

  if (loading) {
    return <div className="p-4">Chargement...</div>;
  }

  return (
    <div className="p-4">
      <Tabs defaultValue="tasks" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tasks">Liste des tâches</TabsTrigger>
          <TabsTrigger value="backup">Sauvegarde & Restauration</TabsTrigger>
        </TabsList>
        
        <TabsContent value="tasks" className="space-y-6">
          <MonthSelector 
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />

          <DebugInfo 
            filteredTasksCount={filteredTasks.length}
            weeklyGroupsCount={weeklyGroups.length}
            selectedMonth={selectedMonth}
          />

          <TaskGroupsDisplay 
            weeklyGroups={weeklyGroups}
            onEditTask={openEditDialog}
            onDeleteTask={deleteTask}
          />
        </TabsContent>
        
        <TabsContent value="backup">
          <BackupRestorePanel />
        </TabsContent>
      </Tabs>

      <EditTaskDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        formValues={formValues}
        onFormChange={handleFormChange}
        onSubmit={handleUpdateTask}
        defaultHourlyRate={defaultHourlyRate}
      />
    </div>
  );
}
