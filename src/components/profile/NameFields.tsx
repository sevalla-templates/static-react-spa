
import { 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel,
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface NameFieldsProps {
  isLoading: boolean;
  isSubmitting: boolean;
  form: any;
  readOnly?: boolean;
}

export function NameFields({ isLoading, isSubmitting, form, readOnly = false }: NameFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        control={form.control}
        name="first_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Prénom</FormLabel>
            <FormControl>
              {isLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : readOnly ? (
                <p className="text-base p-2 bg-muted rounded-md">{field.value || "Non spécifié"}</p>
              ) : (
                <Input
                  placeholder="Votre prénom"
                  {...field}
                  disabled={isLoading || isSubmitting}
                />
              )}
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="last_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nom</FormLabel>
            <FormControl>
              {isLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : readOnly ? (
                <p className="text-base p-2 bg-muted rounded-md">{field.value || "Non spécifié"}</p>
              ) : (
                <Input
                  placeholder="Votre nom"
                  {...field}
                  disabled={isLoading || isSubmitting}
                />
              )}
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
