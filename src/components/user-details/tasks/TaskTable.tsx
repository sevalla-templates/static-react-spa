
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Task } from '@/types/Task';
import { TaskRow } from './TaskRow';

interface TaskTableProps {
  tasks: Task[];
  totalTaskHours: number;
  isAdmin: boolean;
  openEditDialog: (task: Task) => void;
  showWeekLabel?: boolean;
}

export const TaskTable: React.FC<TaskTableProps> = ({ 
  tasks, 
  totalTaskHours, 
  isAdmin, 
  openEditDialog,
  showWeekLabel = false
}) => {
  return (
    <div className="overflow-x-auto">
      {showWeekLabel && tasks.length > 0 && (
        <h2 className="text-lg font-semibold mb-4">{tasks[0].weekLabel}</h2>
      )}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Entreprise</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Heures</TableHead>
            {isAdmin && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TaskRow 
              key={task.id}
              task={task} 
              isAdmin={isAdmin} 
              openEditDialog={openEditDialog}
            />
          ))}
        </TableBody>
        <tfoot>
          <TableRow className="bg-muted/50">
            <TableCell colSpan={3} className="font-medium">Total</TableCell>
            <TableCell className="font-medium">{totalTaskHours}h</TableCell>
            {isAdmin && <TableCell></TableCell>}
          </TableRow>
        </tfoot>
      </Table>
    </div>
  );
};
