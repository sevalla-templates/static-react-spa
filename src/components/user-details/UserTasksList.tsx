
import React, { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { format, startOfMonth, endOfMonth, isSameMonth } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Task, TaskWeekGroup } from '@/types/Task';
import { EditTaskDialog } from '@/components/task/EditTaskDialog';
import { adminGuard } from '@/utils/adminGuard';
import { supabase } from '@/integrations/supabase/client';
import { TaskTable } from './tasks/TaskTable';
import { EmptyTasksMessage } from './tasks/EmptyTasksMessage';
import { useUserHourlyRate } from '@/hooks/useUserHourlyRate';
import { useTaskEditForm } from '@/hooks/useTaskEditForm';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { groupTasksByWeek } from "@/utils/weekGrouping";

interface UserTasksListProps {
  tasks: Task[];
  totalTaskHours: number;
  totalTaskAmount: number;
  isAdmin: boolean;
  userId: string;
  onTaskUpdate?: () => void;
}

export const UserTasksList: React.FC<UserTasksListProps> = ({ 
  tasks,
  totalTaskHours,
  totalTaskAmount,
  isAdmin,
  userId,
  onTaskUpdate
}) => {
  const { userHourlyRate } = useUserHourlyRate(userId);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  
  const { 
    isEditDialogOpen, 
    setIsEditDialogOpen,
    editingTask,
    isUpdating,
    setIsUpdating,
    formValues,
    handleFormChange,
    openEditDialog
  } = useTaskEditForm(userHourlyRate);

  // Filter tasks by the selected month
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const taskDate = new Date(task.date);
      return isSameMonth(taskDate, selectedMonth);
    });
  }, [tasks, selectedMonth]);

  // Group tasks by week
  const weeklyGroups = useMemo(() => {
    return groupTasksByWeek(filteredTasks, selectedMonth);
  }, [filteredTasks, selectedMonth]);

  // Calculate total hours for filtered tasks
  const filteredTotalTaskHours = filteredTasks.reduce((sum, task) => sum + Number(task.hoursworked), 0);

  // Generate month options (6 months in the past, current month, and 5 months in the future)
  const monthOptions = useMemo(() => {
    const options = [];
    const currentDate = new Date();
    
    // Add 6 months backward and 6 months forward
    for (let i = -6; i <= 6; i++) {
      const date = new Date(currentDate);
      date.setMonth(currentDate.getMonth() + i);
      options.push({
        value: format(date, 'yyyy-MM'),
        label: format(date, 'MMMM yyyy', { locale: fr }),
      });
    }
    
    return options;
  }, []);

  const handleUpdateTask = async () => {
    if (!editingTask) return;

    adminGuard(isAdmin, async () => {
      try {
        setIsUpdating(true);
        
        const updatedTask = {
          date: formValues.date,
          description: formValues.description,
          observations: formValues.observations || null,
          company: formValues.company,
          hoursworked: parseFloat(formValues.hoursworked),
          hourlyrate: parseFloat(formValues.hourlyrate || String(userHourlyRate)),
        };

        // Log the update operation for auditing purposes
        console.log(`Admin updating task ${editingTask.id} for user ${userId}`, updatedTask);

        const { error } = await supabase
          .from('tasks')
          .update(updatedTask)
          .eq('id', editingTask.id);

        if (error) {
          console.error("Error updating task:", error);
          throw error;
        }

        setIsEditDialogOpen(false);
        toast.success('La tâche a été modifiée avec succès');
        
        // Refresh the tasks list
        if (onTaskUpdate) {
          onTaskUpdate();
        }
      } catch (error: any) {
        console.error("Error updating task:", error);
        toast.error('Impossible de modifier la tâche: ' + (error.message || 'Erreur inconnue'));
      } finally {
        setIsUpdating(false);
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tâches de l'utilisateur</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Month selector */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Filtrer par mois</h2>
          <Select 
            value={format(selectedMonth, 'yyyy-MM')}
            onValueChange={(value) => {
              const [year, month] = value.split('-');
              const date = new Date();
              date.setFullYear(parseInt(year));
              date.setMonth(parseInt(month) - 1);
              setSelectedMonth(date);
            }}
          >
            <SelectTrigger className="w-[240px]">
              <SelectValue placeholder="Sélectionner un mois" />
            </SelectTrigger>
            <SelectContent>
              {monthOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Display tasks grouped by week */}
        {weeklyGroups.length > 0 ? (
          <div className="space-y-8">
            {weeklyGroups.map((group) => (
              <div key={group.weekLabel} className="mb-8">
                <h2 className="text-lg font-semibold mb-4">{group.weekLabel}</h2>
                <TaskTable 
                  tasks={group.tasks}
                  totalTaskHours={group.tasks.reduce((sum, task) => sum + Number(task.hoursworked), 0)}
                  isAdmin={isAdmin}
                  openEditDialog={openEditDialog}
                />
              </div>
            ))}
            
            {/* Total summary for all filtered tasks */}
            <div className="mt-6 p-4 border rounded-md bg-muted/20">
              <h3 className="font-semibold text-lg">Total pour le mois: {filteredTotalTaskHours}h</h3>
            </div>
          </div>
        ) : (
          <EmptyTasksMessage />
        )}
      </CardContent>

      <EditTaskDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        formValues={formValues}
        onFormChange={handleFormChange}
        onSubmit={handleUpdateTask}
        isSubmitting={isUpdating}
      />
    </Card>
  );
};
