
import { useState } from "react";
import { supabase } from "../integrations/supabase/client";
import { toastSupabaseError } from "../utils/errorHandling";
import { toast } from "sonner";

/**
 * A hook to handle common Supabase operations with proper loading and error handling
 */
export const useSupabaseOperation = () => {
  const [isLoading, setIsLoading] = useState(false);
  
  /**
   * Executes a Supabase operation with proper loading and error handling
   * @param operation The async function containing the Supabase operation
   * @param successMessage Optional success message to display
   * @returns The result of the operation if successful, null otherwise
   */
  const execute = async <T>(
    operation: () => Promise<T>, 
    successMessage?: string
  ): Promise<T | null> => {
    setIsLoading(true);
    
    try {
      const result = await operation();
      
      if (successMessage) {
        toast.success(successMessage);
      }
      
      return result;
    } catch (error) {
      toastSupabaseError(error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };
  
  return {
    execute,
    isLoading
  };
};
