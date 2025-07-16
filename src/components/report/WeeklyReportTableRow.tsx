
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Task } from "@/types/Task";
import { TableCell, TableRow } from "@/components/ui/table";

interface WeeklyReportTableRowProps {
  task: Task;
}

export function WeeklyReportTableRow({ task }: WeeklyReportTableRowProps) {
  const taskDate = new Date(task.date);
  const formattedDate = format(taskDate, "eee dd", { locale: fr });
  
  return (
    <TableRow>
      <TableCell className="font-medium">{formattedDate}</TableCell>
      <TableCell>{task.description}</TableCell>
      <TableCell>{task.observations || "-"}</TableCell>
      <TableCell>{task.hoursworked}h</TableCell>
      <TableCell>{task.company}</TableCell>
      {/* <TableCell>{task.hourlyrate} Ar</TableCell> */}
    </TableRow>
  );
}
