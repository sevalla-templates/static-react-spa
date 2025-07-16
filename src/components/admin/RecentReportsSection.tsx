
import React from "react";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ReportCard from "@/components/report/ReportCard";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

interface Report {
  date: string;
  hours: number;
  amount: number;
  tasks: number;
}

interface RecentReportsSectionProps {
  reports: Report[];
  loading: boolean;
}

const RecentReportsSection: React.FC<RecentReportsSectionProps> = ({ 
  reports, 
  loading 
}) => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-[#1e3a8a]">Rapports récents</h2>
        <Button 
          variant="link" 
          onClick={() => navigate('/report-history')}
          // className="text-[#f59e0b]"
        >
          Voir tous les rapports
        </Button>
      </div>
      
      <div className="space-y-4">
        {loading ? (
          <>
            <Skeleton className="h-16 w-full rounded-md" />
            <Skeleton className="h-16 w-full rounded-md" />
            <Skeleton className="h-16 w-full rounded-md" />
          </>
        ) : reports.length > 0 ? (
          reports.map((report, index) => (
            <ReportCard
              key={index}
              title={format(new Date(report.date), 'dd/MM/yyyy')}
              value={`${report.tasks} tâches - ${report.hours}h - ${report.amount.toFixed(2)}Ar`}
              icon={<FileText className="h-5 w-5" />}
              className="bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
            />
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">Aucun rapport disponible</p>
        )}
      </div>
    </div>
  );
};

export default RecentReportsSection;
