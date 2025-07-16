import { SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, UserRound, Users, FileText } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useIsAdmin } from "@/hooks/useIsAdmin";

interface SidebarNavLinksProps {
  activeClassName: string;
  handleNavigateAndSetTab: (tab: string) => void;
}

export function SidebarNavLinks({
  activeClassName,
  handleNavigateAndSetTab
}: SidebarNavLinksProps) {
  // Use a try-catch to prevent the app from crashing if useLocation is used outside Router
  let location = { pathname: "/" };
  try {
    location = useLocation();
  } catch (error) {
    console.error("useLocation hook error:", error);
    // Continue with default location
  }
  
  const isAdmin = useIsAdmin();

  // Fonction utilitaire pour appliquer la classe active dans la sidebar
  const isTabActive = (tab: string) => {
    return location.pathname === tab;
  };

  return <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {isAdmin && <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNavigateAndSetTab("/admin/dashboard")} className={`flex items-center gap-2 px-2 py-2 rounded-md ${isTabActive("/admin/dashboard") ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}>
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>}

          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => handleNavigateAndSetTab("/profile")} className={`flex items-center gap-2 px-2 py-2 rounded-md ${isTabActive("/profile") ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}>
              <UserRound className="w-5 h-5" />
              <span className="text-sm">Mon Profil</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          {isAdmin && <SidebarMenuItem>
              <SidebarMenuButton onClick={() => handleNavigateAndSetTab("/users")} className={`flex items-center gap-2 px-2 py-2 rounded-md ${isTabActive("/users") ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}>
                <Users className="w-5 h-5" />
                <span>Gestion personnels</span>
              </SidebarMenuButton>
            </SidebarMenuItem>}
          
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => handleNavigateAndSetTab("/weekly-report")} className={`flex items-center gap-2 px-2 py-2 rounded-md ${isTabActive("/weekly-report") ? activeClassName : "text-gray-700 hover:bg-gray-100"}`}>
              <FileText className="w-5 h-5" />
              <span className="text-sm">Rapports</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>;
}
