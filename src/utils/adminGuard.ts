
import { toast } from "sonner";

/**
 * Function to check if user is admin before allowing an action
 * @param isAdmin boolean indicating if user is admin
 * @param action function to execute if user is admin
 * @param errorMessage custom error message to display if user is not admin
 * @returns void
 */
export const adminGuard = (
  isAdmin: boolean, 
  action: () => void, 
  errorMessage: string = "Seul l'administrateur peut effectuer cette action"
): void => {
  if (isAdmin) {
    action();
  } else {
    toast.error(errorMessage);
  }
};
