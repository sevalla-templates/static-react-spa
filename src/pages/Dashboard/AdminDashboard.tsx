
import React from "react";
import ProfileStatisticsCards from "@/components/admin/ProfileStatisticsCards";
import ReportsStatisticsCard from "@/components/admin/ReportsStatisticsCard";
import UnvalidatedPersonnelAlert from "@/components/admin/UnvalidatedPersonnelAlert";
import RecentReportsSection from "@/components/admin/RecentReportsSection";
import UserStatisticsSection from "@/components/admin/UserStatisticsSection";
import DashboardLoadingSkeleton from "@/components/admin/DashboardLoadingSkeleton";
import { useAdminDashboardData } from "@/hooks/useAdminDashboardData";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { toast } from "sonner";
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {
  const {
    profileCount,
    taskSummary,
    recentReports,
    loading
  } = useAdminDashboardData();
  const isAdmin = useIsAdmin();

  // Redirect non-admin users
  if (!isAdmin && !loading) {
    toast.error("Accès refusé: Seuls les administrateurs peuvent accéder à ce tableau de bord");
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <div className="p-6 lg:p-8 space-y-8 relative">
      {/* Arrière-plan BTP stylisé */}
      <div className="absolute inset-0 z-0 opacity-5">
        <img 
          src="/lovable-uploads/c4188512-cc84-4642-be96-afb805bb3be3.png" 
          alt="Arrière-plan BTP" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Contenu du dashboard avec un z-index pour apparaître au-dessus de l'arrière-plan */}
      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#1e3a8a] mb-4 sm:mb-0">
            <span className="bg-gradient-to-r from-blue-800 to-blue-600 bg-clip-text text-transparent">
              Tableau de bord administrateur
            </span>
          </h1>
          
          {!loading && (
            <div className="flex items-center space-x-2 text-sm text-gray-600 font-medium">
              <div className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full flex items-center">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
                Dernière mise à jour: {new Date().toLocaleTimeString()}
              </div>
            </div>
          )}
        </div>
        
        {/* Cards Summary with enhanced styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? <DashboardLoadingSkeleton /> : (
            <>
              {isAdmin && <ProfileStatisticsCards 
                total={profileCount.total} 
                validated={profileCount.validated} 
                unvalidated={profileCount.unvalidated} 
              />}
              <ReportsStatisticsCard totalTasks={taskSummary.totalTasks} />
            </>
          )}
        </div>
        
        {/* Notifications with better styling */}
        {!loading && isAdmin && profileCount.unvalidated > 0 && (
          <div className="mb-8">
            <UnvalidatedPersonnelAlert unvalidatedCount={profileCount.unvalidated} />
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats utilisateurs - now in its own card */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <UserStatisticsSection 
              uniqueUsers={taskSummary.uniqueUsers} 
              totalUsers={isAdmin ? profileCount.total : 0} 
              totalTasks={taskSummary.totalTasks} 
              loading={loading} 
            />
          </div>
          
          {/* Recent Reports - now in its own card with more space */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <RecentReportsSection 
              reports={recentReports} 
              loading={loading} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
