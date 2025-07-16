import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Trash } from "lucide-react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";

interface Profile {
  id: string;
  email?: string;
  role: string;
  is_validated: boolean;
  created_at: string;
  matricule?: string;
}

interface UserManagementTableProps {
  users: Profile[];
  currentUserRole: string;
  onUserUpdated: () => void;
}

const UserManagementTable: React.FC<UserManagementTableProps> = ({ 
  users, 
  currentUserRole, 
  onUserUpdated 
}) => {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const validateUser = async (userId: string) => {
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ is_validated: true })
        .eq("id", userId);

      if (error) throw error;

      toast({
        title: "Utilisateur validé",
        description: "L'utilisateur peut maintenant accéder à l'espace membre et un matricule lui a été assigné",
      });
      
      onUserUpdated();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    }
  };

  const promoteToAdmin = async (userId: string) => {
    try {
      const { error } = await supabase.rpc('promote_to_admin', { user_id: userId });

      if (error) throw error;

      toast({
        title: "Succès",
        description: "L'utilisateur a été promu administrateur",
      });
      
      onUserUpdated();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUserId) return;
    try {
      // Supprimer d'abord les tâches associées à l'utilisateur
      await supabase.from("tasks").delete().eq("userid", selectedUserId);

      // Supprimer le profil
      const { error } = await supabase.from("profiles").delete().eq("id", selectedUserId);

      if (error) throw error;

      toast({
        title: "Utilisateur supprimé",
        description: "L'utilisateur a bien été supprimé.",
      });
      setDeleteDialogOpen(false);
      setSelectedUserId(null);
      onUserUpdated();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
      setDeleteDialogOpen(false);
      setSelectedUserId(null);
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Email</TableHead>
            <TableHead>Matricule</TableHead>
            <TableHead>Rôle</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.email}</TableCell>
              {/* <TableCell className="cursor-pointer hover:text-primary" onClick={() => navigate(`/user-details/${user.id}`)}>{user.id}</TableCell> */}
              <TableCell>{user.matricule || "Non attribué"}</TableCell>
              <TableCell>{user.role}</TableCell>
              {/* <TableCell>{user.email}</TableCell> */}
              <TableCell>
                {user.is_validated ? "Validé" : "En attente"}
                    
              </TableCell>
              <TableCell className="space-x-2">
                {/* Action: Valider */}
                {!user.is_validated && currentUserRole === "admin" && (
                  <Button
                    onClick={() => validateUser(user.id)}
                    variant="outline"
                    size="sm"
                  >
                    Valider
                  </Button>
                )}
                {/* Action: Promouvoir Admin */}
                {user.role !== "admin" && currentUserRole === "admin" && (
                  <Button
                    onClick={() => promoteToAdmin(user.id)}
                    variant="outline"
                    size="sm"
                  >
                    Changer en admin
                  </Button>
                )}
                {/* Action: Supprimer */}
                {currentUserRole === "admin" && (
                  <AlertDialog open={deleteDialogOpen && selectedUserId === user.id} onOpenChange={(open) => {
                    setDeleteDialogOpen(open);
                    if (!open) setSelectedUserId(null);
                  }}>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="ml-1"
                        onClick={() => {
                          setSelectedUserId(user.id);
                          setDeleteDialogOpen(true);
                        }}
                      >
                        <Trash className="w-4 h-4 mr-1" /> Supprimer
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer l'utilisateur</AlertDialogTitle>
                        <AlertDialogDescription>
                          Êtes-vous sûr de vouloir supprimer l'utilisateur <span className="font-mono">{user.id}</span> ?<br/>
                          Cette opération est irréversible et supprimera toutes ses tâches associées.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={handleDeleteUser} 
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Confirmer
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default UserManagementTable;
