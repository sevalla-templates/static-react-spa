
import React from "react";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ReportCard from "@/components/report/ReportCard";

interface Report {
  id: number;
  period: string;
  hours: number;
  amount: number;
}

interface RecentReportsListProps {
  reports: Report[];
}

const RecentReportsList: React.FC<RecentReportsListProps> = ({ reports }) => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-[#1e3a8a]">Rapports récents</h2>
        <Button 
          variant="link" 
          onClick={() => navigate('/report-history')}
          className="text-[#f59e0b]"
        >
          Voir tous les rapports
        </Button>
      </div>
      
      <div className="space-y-4">
        {reports.map((report) => (
          <ReportCard
            key={report.id}
            title={report.period}
            value={`${report.hours}h - ${report.amount.toFixed(2)}Ar`}
            icon={<FileText className="h-5 w-5" />}
            className="bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
};

export default RecentReportsList;
