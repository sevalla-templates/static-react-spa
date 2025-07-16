
import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, UserRound, Plus, ListTodo, Gift, Users, FileText } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useIsAdmin } from "@/hooks/useIsAdmin";

interface SidebarTaskLinksProps {
  activeClassName: string;
  handleNavigateAndSetTab: (tab: string) => void;
}

export function SidebarTaskLinks({
  activeClassName,
  handleNavigateAndSetTab
}: SidebarTaskLinksProps) {
  const location = useLocation();
  const isAdmin = useIsAdmin();
  
  return <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {/* Dashboard (Admin only) */}
          {isAdmin && (
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={() => handleNavigateAndSetTab("/admin/dashboard")} 
                className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/admin/dashboard" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
                tooltip="Dashboard"
              >
                <LayoutDashboard className="w-7 h-7" />
                <span className="text-lg font-medium">Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          {/* Mon Profil */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/profile")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/profile" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Mon Profil"
            >
              <UserRound className="w-7 h-7" />
              <span className="text-lg font-medium">Mon Profil</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          {/* Ajouter une Tâche */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/tasks/add")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/tasks/add" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Ajouter une Tâche"
            >
              <Plus className="w-7 h-7" />
              <span className="text-lg font-medium">Ajouter une Tâche</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          {/* Liste des Tâches */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/tasks")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/tasks" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Liste des Tâches"
            >
              <ListTodo className="w-7 h-7" />
              <span className="text-lg font-medium">Liste des Tâches</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          {/* Ajouter une avance ou Autre */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/advance/add")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/advance/add" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Ajouter une avance ou Autre"
            >
              <Plus className="w-7 h-7" />
              <span className="text-lg font-medium">Ajouter une avance ou Autre</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          {/* Avances/Autre */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/advance/list")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/advance/list" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Avances/Autre"
            >
              <Gift className="w-7 h-7" />
              <span className="text-lg font-medium">Avances/Autre</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          {/* Gestion personnels (Admin only) */}
          {isAdmin && (
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={() => handleNavigateAndSetTab("/users")} 
                className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/users" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
                tooltip="Gestion personnels"
              >
                <Users className="w-7 h-7" />
                <span className="text-lg font-medium">Gestion personnels</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          
          {/* Rapports */}
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => handleNavigateAndSetTab("/weekly-report")} 
              className={`flex items-center gap-4 px-4 py-4 rounded-md ${location.pathname === "/weekly-report" ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}
              tooltip="Rapports"
            >
              <FileText className="w-7 h-7" />
              <span className="text-lg font-medium">Rapports</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>;
}
