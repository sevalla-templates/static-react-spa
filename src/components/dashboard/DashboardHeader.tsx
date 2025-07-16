
import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ListTodo, Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DashboardHeader = () => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold text-gray-900 hidden md:block">Tableau de bord</h1>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
          <Input 
            placeholder="Rechercher..." 
            className="pl-9 w-64 bg-gray-50 border-gray-200 focus:bg-white"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        <Button
          variant="outline"
          onClick={() => navigate('/weekly-report')}
          className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-50 hidden md:flex"
        >
          <FileText className="h-4 w-4" />
          Rapport
        </Button>
        <Button
          variant="default"
          onClick={() => navigate('/tasks/add')}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <ListTodo className="h-4 w-4" />
          <span className="hidden md:inline">Nouvelle tâche</span>
          <span className="md:hidden">Tâche</span>
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500"></span>
        </Button>
      </div>
    </div>
  );
};

export default DashboardHeader;
