
import React, { useEffect, useState } from "react";
import { Sidebar, SidebarContent, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useDashboardTab } from "./Dashboard";
import { useLocation, useNavigate } from "react-router-dom";
import { SidebarTaskLinks } from "./sidebar/SidebarTaskLinks";
import { SidebarLogout } from "./sidebar/SidebarLogout";
import { useValidationStatus } from "@/hooks/useValidationStatus";

const activeClassName = "bg-blue-600 text-white font-semibold";

export function AppSidebar() {
  const {
    user,
    signOut
  } = useAuth();
  const {
    isValidated
  } = useValidationStatus();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Use a try-catch to handle potential router context errors
  let location = { pathname: "/" };
  let navigate = (path: string) => { window.location.href = path; };
  
  try {
    location = useLocation();
    const routerNavigate = useNavigate();
    navigate = routerNavigate;
  } catch (error) {
    console.error("Router hook error:", error);
    // Continue with fallback navigation
  }

  // List of routes where we want to hide the sidebar
  const hiddenRoutes = ['/', '/auth/login', '/auth/signup'];
  const shouldHideSidebar = hiddenRoutes.includes(location.pathname);

  // On récupère la méthode pour changer l'onglet actif depuis le contexte
  let dashboardContext = { activeTab: "", setActiveTab: (tab: string) => {} };
  try {
    dashboardContext = useDashboardTab();
  } catch (error) {
    console.error("Dashboard context error:", error);
  }
  
  const { activeTab, setActiveTab } = dashboardContext;

  useEffect(() => {
    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoading(false);
    });
    supabase.auth.getSession().then(() => {
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);
  
  useEffect(() => {
    if (user) {
      const fetchUserRole = async () => {
        try {
          const {
            data
          } = await supabase.rpc("get_current_user_role");
          setIsAdmin(data === "admin");
        } catch (error) {
          setIsAdmin(false);
          console.error("Erreur lors de la récupération du rôle utilisateur", error);
        }
      };
      fetchUserRole();
    } else {
      setIsAdmin(false);
    }
  }, [user]);
  
  if (loading || shouldHideSidebar) {
    return null;
  }
  
  if (!user) {
    return null;
  }

  // Si l'utilisateur n'est pas validé, on n'affiche pas la barre latérale
  if (isValidated === false) {
    return null;
  }
  
  const handleSignOut = async () => {
    await signOut();
  };

  // Navigation et synchronisation route & onglet
  const handleNavigateAndSetTab = (tab: string) => {
    setActiveTab(tab);
    navigate(tab);
  };
  
  return <Sidebar side="left" collapsible="icon" variant="sidebar" className="deep-blue-gradient text-white">
      <SidebarHeader className="px-4 py-4 border-b border-blue-800 font-bold text-2xl text-white bg-zinc-900">
        Menu Principal
      </SidebarHeader>
      <SidebarContent className="bg-white rounded-none">
        <SidebarTaskLinks 
          activeClassName={activeClassName} 
          handleNavigateAndSetTab={handleNavigateAndSetTab}
        />
      </SidebarContent>
      <SidebarFooter className="px-5 py-5 border-t border-blue-800 bg-zinc-950">
        <SidebarLogout handleSignOut={handleSignOut} />
      </SidebarFooter>
    </Sidebar>;
}
