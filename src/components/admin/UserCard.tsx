import React, { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { UserRound, Mail, Phone, BadgeCheck, CheckCircle, XCircle, FileText, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";

interface UserProfile {
  id: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role: string;
  is_validated: boolean;
  phone_number?: string;
  profile_photo?: string;
  matricule?: string;
}

interface UserCardProps {
  user: UserProfile;
  onUserUpdated: () => void;
  taskCount?: number;
  advanceCount?: number;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onUserUpdated,
  taskCount = 0,
  advanceCount = 0
}) => {
  const [loading, setLoading] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const getInitials = () => {
    if (user.first_name && user.last_name) return `${user.first_name[0]}${user.last_name[0]}`;
    if (user.first_name) return user.first_name[0];
    if (user.email) return user.email[0].toUpperCase();
    return "U";
  };

  const getFullName = () => {
    if (user.first_name && user.last_name) return `${user.first_name} ${user.last_name}`;
    if (user.first_name) return user.first_name;
    return "Utilisateur Sans Nom";
  };

  const handleValidate = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from("profiles").update({ is_validated: true }).eq("id", user.id);
      if (error) throw error;
      toast({ title: "Utilisateur validé", description: "L'utilisateur a été validé avec succès." });
      onUserUpdated();
    } catch (error: any) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSetInactive = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from("profiles").update({ is_validated: false }).eq("id", user.id);
      if (error) throw error;
      toast({ title: "Utilisateur désactivé", description: "L'utilisateur a été désactivé avec succès." });
      onUserUpdated();
    } catch (error: any) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handlePromoteToAdmin = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.rpc("promote_to_admin", { user_id: user.id });
      if (error) throw error;
      toast({ title: "Promotion réussie", description: "L'utilisateur est maintenant administrateur." });
      onUserUpdated();
    } catch (error: any) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await supabase.from("tasks").delete().eq("userid", user.id);
      const { error } = await supabase.from("profiles").delete().eq("id", user.id);
      if (error) throw error;
      toast({ title: "Utilisateur supprimé", description: "L'utilisateur a été supprimé avec succès." });
      onUserUpdated();
    } catch (error: any) {
      toast({ variant: "destructive", title: "Erreur", description: error.message });
    } finally {
      setLoading(false);
      setConfirmDeleteOpen(false);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-blue-50 pb-2">
        <div className="flex items-center space-x-4 flex-wrap">
          <Avatar className="h-16 w-16 border-2 border-blue-100">
            {user.profile_photo ? (
              <AvatarImage src={user.profile_photo} alt={getFullName()} className="object-cover" />
            ) : (
              <AvatarFallback className="text-lg bg-blue-700 text-white">
                {getInitials()}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="max-w-[12rem] break-words">
            <h3 className="text-lg font-semibold break-words">{getFullName()}</h3>
            <p className="text-sm text-gray-600 break-words">{user.matricule || "Sans matricule"}</p>
            <div className="flex items-center mt-1 flex-wrap gap-1">
              {user.is_validated ? (
                <Badge variant="success" className="bg-green-100 text-green-800 border-green-200">
                  <CheckCircle className="w-3 h-3 mr-1" /> Validé
                </Badge>
              ) : (
                <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
                  <XCircle className="w-3 h-3 mr-1" /> Non validé
                </Badge>
              )}
              {user.role === "admin" && (
                <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">
                  <BadgeCheck className="w-3 h-3 mr-1" /> Admin
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <Mail className="mr-2 h-4 w-4 text-gray-500" />
            <span className="break-words">{user.email}</span>
          </div>
          {user.phone_number && (
            <div className="flex items-center text-sm">
              <Phone className="mr-2 h-4 w-4 text-gray-500" />
              <span className="break-words">{user.phone_number}</span>
            </div>
          )}
          <div className="flex items-center text-sm">
            <UserRound className="mr-2 h-4 w-4 text-gray-500" />
            <span className="break-words">Role: {user.role}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="flex items-center text-sm bg-gray-50 p-2 rounded">
              <FileText className="mr-2 h-4 w-4 text-blue-500" />
              {/* <span>{taskCount} tâche</span> */}
            </div>
            <div className="flex items-center text-sm bg-gray-50 p-2 rounded">
              {/* <DollarSign className="mr-2 h-4 w-4 text-green-500" /> */}
              {/* <span>{advanceCount} avances/Autre</span> */}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-2">
        <Button variant="outline" size="sm" onClick={() => navigate(`/user-details/${user.id}`)}>
          Voir Profil
        </Button>

        {!user.is_validated && (
          <Button
            variant="outline"
            size="sm"
            className="border-green-500 text-green-700 hover:bg-green-50"
            onClick={handleValidate}
            disabled={loading}
          >
            <CheckCircle className="mr-1 h-4 w-4" /> Valider
          </Button>
        )}

        {user.is_validated && (
          <Button
            variant="outline"
            size="sm"
            className="border-amber-500 text-amber-700 hover:bg-amber-50"
            onClick={handleSetInactive}
            disabled={loading}
          >
            <XCircle className="mr-1 h-4 w-4" /> Désactiver
          </Button>
        )}

        {user.role !== "admin" && (
          <Button
            variant="outline"
            size="sm"
            className="border-blue-500 text-blue-700 hover:bg-blue-50"
            onClick={handlePromoteToAdmin}
            disabled={loading}
          >
            <BadgeCheck className="mr-1 h-4 w-4" /> Promouvoir Admin
          </Button>
        )}

        <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm" disabled={loading}>
              Supprimer
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Êtes-vous sûr?</AlertDialogTitle>
              <AlertDialogDescription>
                Vous êtes sur le point de supprimer l'utilisateur {getFullName()}. Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
