
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { Pencil, Trash2 } from "lucide-react";
import { Advance } from "@/types/Advance";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useIsAdmin } from "@/hooks/useIsAdmin";

interface AdvanceTableRowProps {
  advance: Advance;
  onEdit: (advance: Advance) => void;
  onDelete: (id: string) => void;
}

export function AdvanceTableRow({ advance, onEdit, onDelete }: AdvanceTableRowProps) {
  const isAdmin = useIsAdmin();
  
  // Function to get initials for avatar fallback
  const getInitials = () => {
    if (advance.user_first_name && advance.user_last_name) {
      return `${advance.user_first_name[0]}${advance.user_last_name[0]}`;
    }
    return "?";
  };
  
  // Function to display user name or email
  const getUserDisplayName = () => {
    if (advance.user_first_name && advance.user_last_name) {
      return `${advance.user_first_name} ${advance.user_last_name}`;
    }
    return "Utilisateur inconnu";
  };
  
  return (
    <TableRow key={advance.id}>
      <TableCell>
        {new Date(advance.createdat).toLocaleDateString()}
      </TableCell>
      {/* {isAdmin && (
        <TableCell>
          <div className="flex items-center space-x-2">
            <Avatar className="h-8 w-8">
              {advance.user_profile_photo ? (
                <AvatarImage src={advance.user_profile_photo} alt={getUserDisplayName()} />
              ) : (
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getInitials()}
                </AvatarFallback>
              )}
            </Avatar>
            <span className="text-sm">{getUserDisplayName()}</span>
          </div>
        </TableCell>
      )} */}
      <TableCell>{advance.type}</TableCell>
      <TableCell>{advance.valeur} Ar</TableCell>
      <TableCell>{advance.motif}</TableCell>
      <TableCell>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => onEdit(advance)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onDelete(advance.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
