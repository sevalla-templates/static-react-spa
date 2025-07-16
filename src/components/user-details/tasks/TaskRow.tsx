
import React from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Edit2Icon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TableCell, TableRow } from '@/components/ui/table';
import { Task } from '@/types/Task';
import { adminGuard } from '@/utils/adminGuard';

interface TaskRowProps {
  task: Task;
  isAdmin: boolean;
  openEditDialog: (task: Task) => void;
}

export const TaskRow: React.FC<TaskRowProps> = ({ 
  task, 
  isAdmin, 
  openEditDialog 
}) => {
  const handleEditClick = () => {
    adminGuard(isAdmin, () => {
      openEditDialog(task);
    });
  };

  return (
    <TableRow key={task.id}>
      <TableCell>{format(new Date(task.date), 'dd/MM/yyyy', { locale: fr })}</TableCell>
      <TableCell>{task.company}</TableCell>
      <TableCell>{task.description || "Aucune description"}</TableCell>
      <TableCell>{task.hoursworked}h</TableCell>
      {isAdmin && (
        <TableCell>
          <Button
            variant="outline"
            size="icon"
            onClick={handleEditClick}
          >
            <Edit2Icon className="h-4 w-4" />
          </Button>
        </TableCell>
      )}
    </TableRow>
  );
};
