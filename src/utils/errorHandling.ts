
import { toast } from "sonner";

/**
 * Handles common Supabase errors and provides user-friendly error messages
 * @param error The error object from Supabase
 * @returns A formatted error message
 */
export const handleSupabaseError = (error: any): string => {
  if (!error) return "An unknown error occurred";
  
  console.error("Supabase error:", error);
  
  // Check if it's an RLS policy violation
  if (error.message?.includes("row-level security") || 
      error.error?.message?.includes("row-level security") ||
      error.details?.includes("row-level security")) {
    return "You don't have permission to perform this operation. Please contact your administrator.";
  }
  
  // Handle other common errors
  if (error.code === "23505") {
    return "A record with this information already exists.";
  }
  
  // Return the original error message if we can't categorize it
  return error.message || error.error?.message || "An error occurred while processing your request";
};

/**
 * Toast wrapper for Supabase errors
 * @param error The error object from Supabase
 */
export const toastSupabaseError = (error: any) => {
  const errorMessage = handleSupabaseError(error);
  toast.error(errorMessage);
};
