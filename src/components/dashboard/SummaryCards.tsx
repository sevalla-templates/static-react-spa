
import React from "react";
import { Clock, DollarSign, ListTodo, FileText } from "lucide-react";
import ReportCard from "@/components/report/ReportCard";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { adminGuard } from "@/utils/adminGuard";

interface SummaryCardsProps {
  totalHours: number;
  totalAmount: number;
  taskCount: number;
  reportCount: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ 
  totalHours, 
  totalAmount, 
  taskCount,
  reportCount
}) => {
  const isAdmin = useIsAdmin();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <ReportCard 
        title="Heures cette semaine" 
        value={`${totalHours} h`}
        icon={<Clock className="h-5 w-5" />}
        className="bg-white border-l-4 border-l-[#1e3a8a]"
      />
      <ReportCard 
        title="Montant cette semaine" 
        value={`${totalAmount.toFixed(2)} Ar`}
        icon=''
        className="bg-white border-l-4 border-l-[#f59e0b]"
      />
      <ReportCard 
        title="Tâches enregistrées" 
        value={taskCount}
        icon={<ListTodo className="h-5 w-5" />}
        className="bg-white border-l-4 border-l-[#ea580c]"
      />
      {isAdmin && (
        <ReportCard 
          title="Rapports générés" 
          value={reportCount}
          icon={<FileText className="h-5 w-5" />}
          className="bg-white border-l-4 border-l-[#1e3a8a]"
        />
      )}
    </div>
  );
};

export default SummaryCards;
