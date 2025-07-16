
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  ListTodo,
  UserRound, 
  Users,
  Plus,
  Gift,
  ChevronRight,
  LogOut,
  Settings,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const SidebarNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = useIsAdmin();
  const { signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };
  
  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };
  
  const menuItems = [
    ...(isAdmin ? [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/admin/dashboard",
        isAdminOnly: true
      }
    ] : []),
    {
      label: "Mon profil",
      icon: UserRound,
      path: "/profile",
      isAdminOnly: false
    },
    ...(isAdmin ? [
      {
        label: "Gestion personnels",
        icon: Users,
        path: "/users",
        isAdminOnly: true
      }
    ] : []),
    {
      label: "Rapports",
      icon: FileText,
      path: "/weekly-report",
      isAdminOnly: false
    },
    {
      label: "Ajouter tâche",
      icon: Plus,
      path: "/tasks/add",
      isAdminOnly: false
    },
    {
      label: "Liste des tâches",
      icon: ListTodo,
      path: "/tasks",
      isAdminOnly: false
    },
    {
      label: "Ajouter avance",
      icon: Plus,
      path: "/advance/add",
      isAdminOnly: false
    },
    {
      label: "Avances/Autre",
      icon: Gift,
      path: "/advance/list",
      isAdminOnly: false
    }
  ];
  
  // Mobile sidebar toggle
  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };
  
  // Desktop sidebar collapse toggle
  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 block lg:hidden">
        <Button 
          variant="outline" 
          size="icon"
          className="bg-white shadow-md border-gray-200"
          onClick={toggleMobileMenu}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>
      
      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 z-40 bg-[#1e3a8a] text-white transition-all duration-300 ease-in-out",
          collapsed ? "w-[70px]" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className={cn(
            "p-4 flex items-center", 
            collapsed ? "justify-center" : "justify-between"
          )}>
            {!collapsed && (
              <div className="flex items-center gap-3">
                <img 
                  src="/lovable-uploads/b338116c-d3a9-42a0-89b0-7561c64b8937.png" 
                  alt="Logo" 
                  className="w-10 h-10"
                />
                <div className="font-semibold leading-tight text-sm">
                  <div>Entreprise Bâtiment</div>
                  <div>&amp; Travaux Publics</div>
                </div>
              </div>
            )}
            {collapsed && (
              <img 
                src="/lovable-uploads/b338116c-d3a9-42a0-89b0-7561c64b8937.png" 
                alt="Logo" 
                className="w-10 h-10"
              />
            )}
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleCollapse}
              className="text-white/80 hover:text-white hover:bg-blue-800/30 hidden lg:flex"
            >
              <ChevronRight className={cn(
                "h-5 w-5 transition-transform", 
                collapsed ? "" : "rotate-180"
              )} />
            </Button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Button
                  key={item.path}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-white/70 hover:text-white hover:bg-blue-800/30",
                    collapsed ? "py-3 px-0 justify-center" : "pl-3 pr-2 py-2",
                    isActive(item.path) ? "bg-blue-800/50 text-white font-medium" : ""
                  )}
                  onClick={() => handleNavigation(item.path)}
                >
                  <item.icon className={cn("h-5 w-5", collapsed ? "" : "mr-3")} />
                  {!collapsed && <span>{item.label}</span>}
                </Button>
              ))}
            </div>
          </nav>
          
          {/* Footer */}
          <div className={cn(
            "p-4 mt-auto border-t border-blue-800/50",
            collapsed ? "flex justify-center" : ""
          )}>
            <Button 
              variant="ghost" 
              onClick={() => signOut()}
              className={cn(
                "text-white/70 hover:text-white hover:bg-red-500/20", 
                collapsed ? "w-10 h-10 p-0" : "w-full"
              )}
            >
              <LogOut className={cn("h-5 w-5", collapsed ? "" : "mr-2")} />
              {!collapsed && <span>Se déconnecter</span>}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Main content push */}
      <div 
        className={cn(
          "lg:ml-64 transition-all duration-300 ease-in-out",
          collapsed ? "lg:ml-[70px]" : ""
        )}
      />
    </>
  );
};

export default SidebarNav;
