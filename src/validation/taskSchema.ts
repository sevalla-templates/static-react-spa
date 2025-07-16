
import * as z from "zod";

export const taskSchema = z.object({
  date: z.date({
    required_error: "La date est requise",
  }),
  company: z.string().min(1, "Le nom de l'entreprise est requis"),
  description: z.string().min(1, "La description est requise"),
  hoursWorked: z.number().min(0.1, "Les heures travaillées sont requises"),
  hourlyRate: z.number().optional(), // Make hourly rate optional since it comes from profile
  observations: z.string().optional(),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
