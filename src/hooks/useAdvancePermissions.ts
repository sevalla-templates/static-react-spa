
import { useIsAdmin } from "./useIsAdmin";
import { adminGuard } from "../utils/adminGuard";

export const useAdvancePermissions = () => {
  const isAdmin = useIsAdmin();
  
  const canEditAdvance = () => isAdmin;
  
  const guardAdvanceEdit = (action: () => void) => {
    adminGuard(
      isAdmin, 
      action,
      "La déduction ne peut être modifiée que par l'administrateur"
    );
  };
  
  return {
    isAdmin,
    canEditAdvance,
    guardAdvanceEdit
  };
};
