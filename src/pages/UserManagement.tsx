
import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import AdminPanelContainer from "@/components/admin/AdminPanelContainer";
import UserCard from "@/components/admin/UserCard";
import { Button } from "@/components/ui/button";
import { Search, UserPlus, RefreshCw, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { Navigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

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
  created_at: string;
}

const UserManagement = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValue, setFilterValue] = useState<"all" | "validated" | "unvalidated">("all");
  const isAdmin = useIsAdmin();

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Get profiles directly instead of using admin.listUsers
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("*");

      if (profilesError) throw profilesError;

      // Set the profiles as users directly
      setUsers(profiles || []);
    } catch (error: any) {
      console.error("Error fetching users:", error);
      toast.error("Impossible de récupérer la liste des utilisateurs", {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  // Filter users based on search term and validation status
  const filteredUsers = users.filter(
    user => {
      // First filter by search term
      const matchesSearch = 
        (user.first_name && user.first_name.toLowerCase().includes(searchTerm.toLowerCase())) || 
        (user.last_name && user.last_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.matricule && user.matricule.toLowerCase().includes(searchTerm.toLowerCase()));
      
      // Then filter by validation status if needed
      if (filterValue === "all") return matchesSearch;
      if (filterValue === "validated") return matchesSearch && user.is_validated;
      if (filterValue === "unvalidated") return matchesSearch && !user.is_validated;
      
      return matchesSearch;
    }
  );

  // Redirect non-admin users
  if (!isAdmin && !loading) {
    toast.error("Accès refusé: Seuls les administrateurs peuvent accéder à cette page");
    return <Navigate to="/dashboard" replace />;
  }

  const handleFilterChange = (value: "all" | "validated" | "unvalidated") => {
    setFilterValue(value);
  };

  return (
    <AdminPanelContainer title="Gestion des personnels">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Rechercher par nom, email ou matricule..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-full border-gray-300 focus:border-blue-300 focus:ring-blue-200"
            />
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  {filterValue === "all" ? "Tous" : 
                   filterValue === "validated" ? "Validés" : "Non validés"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => handleFilterChange("all")}>
                    Tous les utilisateurs
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleFilterChange("validated")}>
                    Utilisateurs validés
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleFilterChange("unvalidated")}>
                    Utilisateurs non validés
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button 
              onClick={fetchUsers} 
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Actualiser
            </Button>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <UserPlus className="h-4 w-4" />
              Ajouter
            </Button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-64 animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-full bg-gray-200"></div>
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-200 rounded"></div>
                  <div className="h-3 w-24 bg-gray-200 rounded"></div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="h-3 w-full bg-gray-200 rounded"></div>
                <div className="h-3 w-5/6 bg-gray-200 rounded"></div>
                <div className="h-3 w-3/4 bg-gray-200 rounded"></div>
              </div>
              <div className="flex justify-end mt-6">
                <div className="h-8 w-24 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <UserCard 
                key={user.id} 
                user={user} 
                onUserUpdated={fetchUsers} 
              />
            ))
          ) : (
            <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Aucun utilisateur trouvé</h3>
                <p className="text-gray-500 mt-2">Veuillez essayer avec d'autres termes de recherche ou filtres</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Pagination if needed in the future */}
      {filteredUsers.length > 0 && (
        <div className="mt-6 flex justify-center">
          <nav className="inline-flex rounded-lg shadow">
            <button className="px-3 py-1 rounded-l-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
              Précédent
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white font-medium border border-blue-600">
              1
            </button>
            <button className="px-3 py-1 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 rounded-r-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
              Suivant
            </button>
          </nav>
        </div>
      )}
    </AdminPanelContainer>
  );
};

export default UserManagement;
