import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, BriefcaseIcon, FileTextIcon, ClockIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { taskSchema, type TaskFormValues } from '@/validation/taskSchema';
import { useTaskSubmission } from '@/hooks/useTaskSubmission';
import { useValidationStatus } from '@/hooks/useValidationStatus';
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function AddTaskForm() {
  const { isValidated, matricule } = useValidationStatus();
  const { isSubmitting, submitTask } = useTaskSubmission();
  const { user } = useAuth();
  const [userHourlyRate, setUserHourlyRate] = useState<number>(0);
  const [isLoadingRate, setIsLoadingRate] = useState(true);

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      date: undefined,
      company: "",
      description: "",
      hoursWorked: undefined,
      observations: "",
    },
  });

  // This ensures form reset works properly by explicitly defining all defaults
  const resetFormFields = () => {
    form.reset({
      date: undefined,
      company: "",
      description: "",
      hoursWorked: undefined,
      observations: "",
    });
  };

  useEffect(() => {
    const fetchHourlyRate = async () => {
      if (!user) return;
      
      try {
        setIsLoadingRate(true);
        const { data, error } = await supabase
          .from("profiles")
          .select("hourly_rate")
          .eq("id", user.id)
          .single();
        
        if (error) throw error;
        
        if (data && data.hourly_rate !== null) {
          setUserHourlyRate(data.hourly_rate);
        }
      } catch (error: any) {
        console.error("Error fetching hourly rate:", error);
        toast.error("Impossible de récupérer le taux horaire");
      } finally {
        setIsLoadingRate(false);
      }
    };
    
    fetchHourlyRate();
  }, [user]);

  const onSubmit = (data: TaskFormValues) => {
    // Override hourlyRate with the user's profile hourly rate
    submitTask(
      { ...data, hourlyRate: userHourlyRate },
      resetFormFields // Use our custom reset function instead of form.reset
    );
  };

  if (isValidated === false) {
    return (
      <Alert variant="destructive" className="mb-8">
        <AlertTitle>Votre compte n'a pas encore été validé</AlertTitle>
        <AlertDescription>
          Vous ne pouvez pas ajouter de tâche. Merci de patienter, un administrateur va valider votre compte prochainement.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <fieldset disabled={isValidated === null || isSubmitting} className={isValidated === null ? "opacity-50 pointer-events-none" : ""}>
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date de la tâche</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "dd/MM/yyyy")
                        ) : (
                          <span>Sélectionner une date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Display matricule if available */}
          {matricule && (
            <div className="mb-4 text-sm text-muted-foreground">
              Matricule: <span className="font-medium">{matricule}</span>
            </div>
          )}

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Entreprise</FormLabel>
                <FormControl>
                  <div className="relative">
                    <BriefcaseIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-8" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <div className="relative">
                    <FileTextIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Textarea className="pl-8 min-h-[100px]" {...field} />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="hoursWorked"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Heures travaillées</FormLabel>
                <FormControl>
                  <div className="relative">
                    <ClockIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      type="number" 
                      step="0.5" 
                      className="pl-8" 
                      {...field} 
                      onChange={e => field.onChange(parseFloat(e.target.value) || null)}
                      value={field.value === undefined ? '' : field.value}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Display the hourly rate from profile (read-only) */}
          <div className="mt-4">
            <p className="text-sm font-medium mb-2">Taux horaire</p>
            <div className="flex items-center p-2 bg-muted rounded-md">
              <span className="font-medium">{userHourlyRate} Ar/h</span>
              <span className="text-xs text-muted-foreground ml-2">(défini dans votre profil)</span>
            </div>
          </div>

          <FormField
            control={form.control}
            name="observations"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Observations (facultatif)</FormLabel>
                <FormControl>
                  <Textarea 
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" disabled={isSubmitting || isValidated === null || isLoadingRate}>
            {isSubmitting ? "Ajout en cours..." : "Ajouter la tâche"}
          </Button>
        </fieldset>
      </form>
    </Form>
  );
}
