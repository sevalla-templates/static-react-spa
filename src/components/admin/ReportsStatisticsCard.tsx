
import React from "react";
import { FileText } from "lucide-react";
import ReportCard from "@/components/report/ReportCard";
import { useIsAdmin } from "@/hooks/useIsAdmin";

interface ReportsStatisticsProps {
  totalTasks: number;
}

const ReportsStatisticsCard: React.FC<ReportsStatisticsProps> = ({ totalTasks }) => {
  const isAdmin = useIsAdmin();
  
  // If the user is not an admin, don't show the card with reports count
  if (!isAdmin) {
    return null;
  }
  
  return (
    <ReportCard
      title="Rapports Générés"
      value={totalTasks.toString()}
      icon={<FileText className="h-5 w-5" />}
      className="bg-white border-l-4 border-l-[#f59e0b]"
    />
  );
};

export default ReportsStatisticsCard;
