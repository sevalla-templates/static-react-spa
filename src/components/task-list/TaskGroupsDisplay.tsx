
import React from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Task } from "@/types/Task";
import { TaskTableRow } from "../task/TaskTableRow";
import { EmptyTasksMessage } from "../user-details/tasks/EmptyTasksMessage";

interface WeekGroup {
  weekLabel: string;
  tasks: Task[];
}

interface TaskGroupsDisplayProps {
  weeklyGroups: WeekGroup[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskGroupsDisplay: React.FC<TaskGroupsDisplayProps> = ({ 
  weeklyGroups, 
  onEditTask, 
  onDeleteTask 
}) => {
  const isMobile = useIsMobile();

  if (weeklyGroups.length === 0) {
    return <EmptyTasksMessage />;
  }

  return (
    <>
      {weeklyGroups.map((group) => (
        <div key={group.weekLabel} className="mb-8">
          <h2 className="text-lg font-semibold mb-4">{group.weekLabel}</h2>
          <div className={`rounded-md border overflow-x-auto ${isMobile ? 'max-w-[95vw]' : ''}`}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="whitespace-nowrap">Date</TableHead>
                  <TableHead className="whitespace-nowrap">Tâches effectués</TableHead>
                  <TableHead className="whitespace-nowrap">Autres observations</TableHead>
                  <TableHead className="whitespace-nowrap">Entreprise</TableHead>
                  <TableHead className="whitespace-nowrap">Heures</TableHead>
                  <TableHead className="whitespace-nowrap">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.tasks.map((task) => (
                  <TaskTableRow
                    key={task.id}
                    task={task}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      ))}
    </>
  );
};
