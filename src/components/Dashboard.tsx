
import React, { useEffect, useState, useContext, createContext } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

type DashboardTabContextType = {
  activeTab: string;
  setActiveTab: (value: string) => void;
};
const DashboardTabContext = createContext<DashboardTabContextType>({
  activeTab: "/admin/dashboard",
  setActiveTab: () => {},
});
export const useDashboardTab = () => useContext(DashboardTabContext);

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>("/admin/dashboard");
  const isMobile = useIsMobile();

  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    if (user) {
      const checkUserRole = async () => {
        try {
          const { data: role } = await supabase.rpc('get_current_user_role');
          setIsAdmin(role === 'admin');
        } catch (error) {
          console.error("Erreur lors de la vérification du rôle:", error);
        }
      };
      checkUserRole();
    }
  }, [user]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    navigate(tab);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#1e3a8a] via-[#f59e0b] to-[#ea580c]">
        <div className="text-center space-y-4 px-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white drop-shadow-lg tracking-wide">Bienvenue sur votre Espace Membre</h1>
          <p className="text-lg sm:text-xl text-white mb-8 drop-shadow-md max-w-lg mx-auto leading-relaxed">Connectez-vous pour accéder à votre espace personnel</p>
          <Button 
            onClick={() => navigate('/auth/login')}
            className="bg-white text-[#1e3a8a] font-semibold hover:bg-gray-100 transition-colors px-8 py-3 rounded-lg shadow-md shadow-[#1e3a8a]/30"
          >
            Se connecter
          </Button>
        </div>
      </div>
    );
  }

  return (
    <DashboardTabContext.Provider value={{ activeTab, setActiveTab: handleTabChange }}>
      <div className="min-h-screen bg-gradient-to-tr from-[#1e3a8a] via-[#f59e0b] to-[#ea580c]">
        <div className="max-w-7xl mx-auto py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-10 sm:py-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg shadow-[#00000033]">
            <div className={`flex ${isMobile ? 'flex-col space-y-4' : 'justify-between items-center'} mb-8 border-b border-[#f59e0b]/50 pb-4`}>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a8a] tracking-tight">
                Bonjour, <span className="text-[#ea580c]">{user.email}</span>
              </h1>
              <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'items-center space-x-4'}`}>
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/weekly-report')}
                  className="flex items-center border-[#1e3a8a] text-[#1e3a8a] hover:bg-gradient-to-tr hover:from-[#1e3a8a] hover:via-[#f59e0b] hover:to-[#ea580c] hover:text-white transition-colors shadow-md"
                  size="default"
                >
                  <FileText className="h-5 w-5 mr-3" /> Rapports hebdomadaires
                </Button>
                <Button 
                  variant="outline" 
                  onClick={signOut}
                  className="border-[#1e3a8a] text-[#1e3a8a] hover:bg-gradient-to-tr hover:from-[#1e3a8a] hover:via-[#f59e0b] hover:to-[#ea580c] hover:text-white transition-colors shadow-md"
                  size="default"
                >
                  Se déconnecter
                </Button>
              </div>
            </div>
            
            <div className="text-center mt-10">
              <p className="text-lg text-[#1e3a8a] font-semibold tracking-wide max-w-xl mx-auto leading-relaxed">
                Utilisez la barre latérale pour naviguer entre les différentes fonctionnalités.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardTabContext.Provider>
  );
};

export default Dashboard;
