
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Task } from "@/types/Task";
import AdminPanelContainer from "./admin/AdminPanelContainer";
import UserManagementTable from "./admin/UserManagementTable";
import UserTasksAccordion from "./admin/UserTasksAccordion";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { AlertTriangle } from "lucide-react";

interface Profile {
  id: string;
  email?: string;
  role: string;
  is_validated: boolean;
  created_at: string;
  matricule?: string;
}

interface UserWithTasks extends Profile {
  tasks: Task[];
}

export default function AdminPanel() {
  const [usersWithTasks, setUsersWithTasks] = useState<UserWithTasks[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRole, setCurrentUserRole] = useState<string>('');
  const { toast } = useToast();
  const isAdmin = useIsAdmin();

  const fetchCurrentUserRole = async () => {
    try {
      const { data, error } = await supabase.rpc('get_current_user_role');
      if (error) throw error;
      setCurrentUserRole(data as string);
    } catch (error: any) {
      console.error("Erreur lors de la récupération du rôle:", error);
    }
  };

  const fetchUsersAndTasks = async () => {
    setLoading(true);
    try {
      console.log("Début de la récupération des utilisateurs...");
      
      // Récupérer tous les utilisateurs sans filtrage supplémentaire
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("*")
        .eq("is_validated", false);

      if (profilesError) {
        console.error("Erreur lors de la récupération des profils:", profilesError);
        throw profilesError;
      }

      console.log("Profils récupérés:", profiles?.length, "profils");
      if (profiles) {
        console.log("IDs des profils:", profiles.map(p => p.id).join(', '));
      }

      // Récupérer toutes les tâches
      const { data: allTasks, error: tasksError } = await supabase
        .from("tasks")
        .select("*")
        .order("date", { ascending: false });

      if (tasksError) {
        console.error("Erreur lors de la récupération des tâches:", tasksError);
        throw tasksError;
      }

      console.log("Tâches récupérées:", allTasks?.length);

      // Grouper les tâches par utilisateur
      const usersWithTasksData = profiles?.map(profile => {
        const userTasks = allTasks?.filter(task => task.userid === profile.id) || [];
        return {
          ...profile,
          tasks: userTasks,
        };
      }) || [];

      console.log("Utilisateurs avec tâches:", usersWithTasksData.length);
      setUsersWithTasks(usersWithTasksData);
    } catch (error: any) {
      console.error("Erreur lors de la récupération des données:", error);
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message || "Impossible de récupérer les données",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // On vérifie si l'utilisateur est admin avant de récupérer les données
    if (isAdmin) {
      fetchUsersAndTasks();
      fetchCurrentUserRole();
    } else {
      setLoading(false);
    }
  }, [isAdmin]);

  if (loading) {
    return (
      <AdminPanelContainer title="Gestion des utilisateurs">
        <div className="bg-white rounded-xl shadow-sm p-10 flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Chargement des données...</p>
        </div>
      </AdminPanelContainer>
    );
  }

  // Si l'utilisateur n'est pas admin, afficher un message d'erreur
  if (!isAdmin) {
    return (
      <AdminPanelContainer title="Accès refusé">
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-red-800 mb-2">Accès non autorisé</h3>
            <p className="text-red-600 max-w-md">
              Vous n'avez pas les droits d'accès à ce panneau d'administration. 
              Veuillez contacter votre administrateur pour plus d'informations.
            </p>
          </div>
        </div>
      </AdminPanelContainer>
    );
  }

  return (
    <AdminPanelContainer title="Gestion des utilisateurs non validés">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <UserManagementTable 
          users={usersWithTasks} 
          currentUserRole={currentUserRole} 
          onUserUpdated={fetchUsersAndTasks}
        />
      </div>

      {/* <h2 className="text-2xl font-bold mb-6">Tâches par utilisateur</h2> */}
      {/* <UserTasksAccordion usersWithTasks={usersWithTasks} /> */}
    </AdminPanelContainer>
  );
}
