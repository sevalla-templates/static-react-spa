
import React from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ListTodo, Building2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const QuickAccess = () => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-[#1e3a8a] mb-4">Accès rapide</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Button 
          variant="outline"
          onClick={() => navigate('/weekly-report')}
          // Gardons le même texte pour éviter de changer l'UI inutilement
        >
          <FileText className="h-8 w-8 mb-2" />
          <span>Rapport mensuel</span>
        </Button>
        <Button 
          variant="outline"
          onClick={() => navigate('/tasks')}
          className="flex flex-col items-center justify-center p-6 h-auto border-[#f59e0b] text-[#f59e0b] hover:bg-[#f59e0b] hover:text-white transition-colors"
        >
          <ListTodo className="h-8 w-8 mb-2" />
          <span>Mes tâches</span>
        </Button>
        <Button 
          variant="outline"
          onClick={() => navigate('/companies')}
          className="flex flex-col items-center justify-center p-6 h-auto border-[#ea580c] text-[#ea580c] hover:bg-[#ea580c] hover:text-white transition-colors"
        >
          <Building2 className="h-8 w-8 mb-2" />
          <span>Entreprises</span>
        </Button>
        <Button 
          variant="outline"
          onClick={() => navigate('/report-history')}
          className="flex flex-col items-center justify-center p-6 h-auto border-[#1e3a8a] text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white transition-colors"
        >
          <Calendar className="h-8 w-8 mb-2" />
        </Button>
      </div>
    </div>
  );
};

export default QuickAccess;
