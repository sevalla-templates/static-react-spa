
import { useState } from 'react';
import { Task } from '@/types/Task';

interface TaskFormValues {
  date: string;
  description: string;
  observations: string;
  company: string;
  hoursworked: string;
  hourlyrate: string;
}

export const useTaskEditForm = (defaultHourlyRate: number = 0) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [formValues, setFormValues] = useState<TaskFormValues>({
    date: '',
    description: '',
    observations: '',
    company: '',
    hoursworked: '',
    hourlyrate: '',
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  return {
    isEditDialogOpen,
    setIsEditDialogOpen,
    editingTask,
    setEditingTask,
    isUpdating,
    setIsUpdating,
    formValues,
    handleFormChange,
    openEditDialog,
  };
};
