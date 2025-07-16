
import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { startOfWeek } from "date-fns";
import { useWeeklyTasks } from "@/hooks/useWeeklyTasks";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import SummaryCards from "@/components/dashboard/SummaryCards";
import RecentReportsList from "@/components/dashboard/RecentReportsList";
import QuickAccess from "@/components/dashboard/QuickAccess";
import { getUserName } from "@/utils/getUserName";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const currentDate = new Date();
  const { totalHours, totalAmount, tasks } = useWeeklyTasks(startOfWeek(currentDate));
  const [userName, setUserName] = useState<string>("");

  useEffect(() => {
    if (user) {
      getUserName(user).then(name => setUserName(name));
    }
  }, [user]);

  if (!user) {
    navigate('/auth/login');
    return null;
  }

  // Recent reports data for display
  const recentReports = [
    { 
      id: 1, 
      period: "Semaine 17 - 2025", 
      hours: 35, 
      amount: 1750.00 
    },
    { 
      id: 2, 
      period: "Semaine 16 - 2025", 
      hours: 38, 
      amount: 1900.00 
    },
    { 
      id: 3, 
      period: "Semaine 15 - 2025", 
      hours: 32, 
      amount: 1600.00 
    }
  ];

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1e3a8a]">
          {userName ? `Bienvenue, ${userName}!` : "Bienvenue!"}
        </h1>
        <p className="text-gray-600 mt-2">Voici un aperçu de vos activités récentes.</p>
      </div>
      <DashboardHeader />
      <SummaryCards 
        totalHours={totalHours} 
        totalAmount={totalAmount} 
        taskCount={tasks ? tasks.length : 0}
        reportCount={recentReports.length}
      />
      <RecentReportsList reports={recentReports} />
      <QuickAccess />
    </DashboardLayout>
  );
};

export default Dashboard;
