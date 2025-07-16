
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Edit2Icon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { Task } from "@/types/Task";

interface TaskTableRowProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export const TaskTableRow = ({ task, onEdit, onDelete }: TaskTableRowProps) => {
  return (
    <TableRow className="hover:bg-muted/50">
      <TableCell className="whitespace-nowrap">
        {format(parseISO(task.date), "eee dd MMM", { locale: fr })}
      </TableCell>
      <TableCell className="max-w-[300px] break-words whitespace-pre-wrap">
        {task.description}
      </TableCell>
      <TableCell className="max-w-[300px] break-words whitespace-pre-wrap">
        {task.observations}
      </TableCell>
      <TableCell className="whitespace-nowrap">{task.company}</TableCell>
      <TableCell className="whitespace-nowrap">{task.hoursworked}h</TableCell>
      {/* <TableCell className="whitespace-nowrap">{task.hourlyrate}Ar/h</TableCell>
      <TableCell className="whitespace-nowrap">{(task.hoursworked * task.hourlyrate).toFixed(2)}Ar</TableCell> */}
      <TableCell>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onEdit(task)}
          >
            <Edit2Icon className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onDelete(task.id)}
          >
            <Trash2Icon className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};
