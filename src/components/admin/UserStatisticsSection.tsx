
import React from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

interface UserStatisticsProps {
  uniqueUsers: number;
  totalUsers: number;
  totalTasks: number;
  loading: boolean;
}

const UserStatisticsSection: React.FC<UserStatisticsProps> = ({ 
  uniqueUsers, 
  totalUsers, 
  totalTasks, 
  loading 
}) => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-[#1e3a8a] mb-4">Honoraires</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-4 rounded-md">
          <h3 className="text-lg font-medium text-[#1e3a8a] mb-2">Personnel actif</h3>
          <p className="text-lg text-gray-700">
            {loading ? <Skeleton className="h-6 w-16 inline-block" /> : `${uniqueUsers} / ${totalUsers}`}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Utilisateurs ayant soumis des tâches
          </p>
        </div>
        <div className="bg-gray-50 p-4 rounded-md">
          <h3 className="text-lg font-medium text-[#f59e0b] mb-2">Moyenne des tâches</h3>
          <p className="text-lg text-gray-700">
            {loading ? (
              <Skeleton className="h-6 w-16 inline-block" />
            ) : (
              uniqueUsers > 0 
                ? (totalTasks / uniqueUsers).toFixed(1) 
                : "0"
            )}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Tâches par utilisateur actif
          </p>
        </div>
      </div>
      <div className="mt-6 text-center">
        <Button 
          onClick={() => navigate('/admin')} 
          className="bg-gradient-to-tr from-[#1e3a8a] via-[#f59e0b] to-[#ea580c] text-white hover:opacity-90 transition-colors shadow-md"
        >
          Voir tous les détails
        </Button>
      </div>
    </div>
  );
};

export default UserStatisticsSection;
