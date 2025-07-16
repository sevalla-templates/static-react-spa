
import React from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface UnvalidatedPersonnelAlertProps {
  unvalidatedCount: number;
}

const UnvalidatedPersonnelAlert: React.FC<UnvalidatedPersonnelAlertProps> = ({ 
  unvalidatedCount 
}) => {
  const navigate = useNavigate();
  
  if (unvalidatedCount <= 0) {
    return null;
  }
  
  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-md shadow">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <Bell className="h-5 w-5 text-amber-500" />
        </div>
        <div className="ml-3">
          <h3 className="text-amber-800 font-medium">Personnel en attente de validation</h3>
          <div className="mt-2 text-amber-700">
            <p>Il y a {unvalidatedCount} membres du personnel qui attendent d'être validés.</p>
          </div>
          <div className="mt-4">
            <Button 
              onClick={() => navigate("/admin")} 
              variant="outline" 
              className="border-amber-600 text-amber-700 hover:bg-amber-100"
            >
              Gérer les validations
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnvalidatedPersonnelAlert;
