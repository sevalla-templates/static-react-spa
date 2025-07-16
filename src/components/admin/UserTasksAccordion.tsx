
import React from "react";
import { format } from "date-fns";
import { Task } from "@/types/Task";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHead,
  TableRow,
} from "@/components/ui/table";

interface Profile {
  id: string;
  email?: string;
  role: string;
  is_validated: boolean;
  created_at: string;
  matricule?: string;
}

interface UserWithTasks extends Profile {
  tasks: Task[];
}

interface UserTasksAccordionProps {
  usersWithTasks: UserWithTasks[];
}

const UserTasksAccordion: React.FC<UserTasksAccordionProps> = ({ usersWithTasks }) => {
  return (
    <div className="space-y-4">
      {usersWithTasks.map((user) => (
        <Accordion type="single" collapsible key={user.id} className="border rounded-md">
          <AccordionItem value={user.id}>
            <AccordionTrigger className="px-4">
              <div className="flex justify-between w-full">
                <span>
                  {user.matricule ? `${user.matricule} - ` : ""}{user.id}
                </span>
                <span className="text-sm text-gray-500">{user.tasks.length} tâches</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              {user.tasks.length > 0 ? (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Entreprise</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Heures</TableHead>
                        <TableHead>Taux</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {user.tasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell>{format(new Date(task.date), 'dd/MM/yyyy')}</TableCell>
                          <TableCell>{task.company}</TableCell>
                          <TableCell>{task.description}</TableCell>
                          <TableCell>{task.hoursworked}h</TableCell>
                          <TableCell>{task.hourlyrate}Ar/h</TableCell>
                           <TableCell>{(task.hoursworked * task.hourlyrate).toFixed(2)}Ar</TableCell> 
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <p className="px-4 py-2 text-sm text-gray-500">Aucune tâche pour cet utilisateur</p>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ))}
    </div>
  );
};

export default UserTasksAccordion;
