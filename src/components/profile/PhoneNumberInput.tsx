
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface PhoneNumberInputProps {
  isLoading: boolean;
  isSubmitting: boolean;
  form: any;
  readOnly?: boolean;
}

export function PhoneNumberInput({
  isLoading,
  isSubmitting,
  form,
  readOnly = false,
}: PhoneNumberInputProps) {
  return (
    <FormField
      control={form.control}
      name="phone_number"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Numéro de téléphone</FormLabel>
          <FormControl>
            {isLoading ? (
              <Skeleton className="h-10 w-full" />
            ) : readOnly ? (
              <p className="text-base p-2 bg-muted rounded-md">{field.value || "Non spécifié"}</p>
            ) : (
              <Input 
                type="tel" 
                placeholder="+33612345678" 
                {...field}
                disabled={isSubmitting}
              />
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
