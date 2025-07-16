
import { useState } from "react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  DropdownMenu,
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

// Predefined hourly rate options (in Ar)
const HOURLY_RATE_OPTIONS = [10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50];

interface HourlyRateInputProps {
  form: any;
  isLoading: boolean;
  isSubmitting: boolean;
  readOnly?: boolean;
}

export function HourlyRateInput({ form, isLoading, isSubmitting, readOnly = false }: HourlyRateInputProps) {
  const [showCustomRate, setShowCustomRate] = useState(false);
  
  // Set a specific rate from the dropdown
  const handleSelectRate = (rate: number) => {
    form.setValue("hourly_rate", rate);
  };
  
  // Toggle between dropdown selection and custom rate input
  const toggleCustomRateInput = () => {
    setShowCustomRate(!showCustomRate);
  };
  
  return (
    <FormField
      control={form.control}
      name="hourly_rate"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Taux horaire (Ar)</FormLabel>
          <FormControl>
            {isLoading ? (
              <Skeleton className="h-10 w-full" />
            ) : readOnly ? (
              <p className="text-base p-2 bg-muted rounded-md">{field.value || "Non spécifié"} Ar</p>
            ) : (
              <div className="space-y-2">
                {!showCustomRate ? (
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="w-full flex justify-between items-center"
                          disabled={isLoading || isSubmitting}
                        >
                          <span>{field.value ? `${field.value} Ar` : "Sélectionner un taux"}</span>
                          <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-48" align="start">
                        {HOURLY_RATE_OPTIONS.map((rate) => (
                          <DropdownMenuItem 
                            key={rate} 
                            onClick={() => handleSelectRate(rate)}
                          >
                            {rate} Ar
                          </DropdownMenuItem>
                        ))}
                        <DropdownMenuItem 
                          onClick={toggleCustomRateInput}
                          className="border-t mt-1 pt-1 font-medium"
                        >
                          Taux personnalisé...
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                      disabled={isLoading || isSubmitting}
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm" 
                      onClick={toggleCustomRateInput}
                      className="w-full"
                      disabled={isLoading || isSubmitting}
                    >
                      Utiliser taux prédéfinis
                    </Button>
                  </div>
                )}
              </div>
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
