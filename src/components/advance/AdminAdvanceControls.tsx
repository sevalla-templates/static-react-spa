
import React from 'react';
import { Button } from "../ui/button";
import { useIsAdmin } from "../../hooks/useIsAdmin";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { toast } from "sonner";
import { LockIcon, Edit } from "lucide-react";

interface AdminAdvanceControlsProps {
  onEdit: () => void;
}

const AdminAdvanceControls = ({ onEdit }: AdminAdvanceControlsProps) => {
  const isAdmin = useIsAdmin();

  const handleEditClick = () => {
    if (isAdmin) {
      onEdit();
    } else {
      toast.error("Seul l'administrateur peut modifier la déduction");
    }
  };

  return (
    <div className="flex items-center justify-end">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0" 
            onClick={handleEditClick}
          >
            {isAdmin ? (
              <Edit className="h-4 w-4" />
            ) : (
              <LockIcon className="h-4 w-4 text-gray-400" />
            )}
            <span className="sr-only">Modifier la déduction</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          {isAdmin 
            ? "Modifier la déduction" 
            : "Seul l'administrateur peut modifier la déduction"}
        </TooltipContent>
      </Tooltip>
    </div>
  );
};

export default AdminAdvanceControls;
