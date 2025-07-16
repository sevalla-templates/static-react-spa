
import React from "react";
import { Users, AlertTriangle } from "lucide-react";
import ReportCard from "@/components/report/ReportCard";
import { useIsAdmin } from "@/hooks/useIsAdmin";

interface ProfileStatisticsProps {
  total: number;
  validated: number;
  unvalidated: number;
}

const ProfileStatisticsCards: React.FC<ProfileStatisticsProps> = ({ 
  total, 
  validated, 
  unvalidated 
}) => {
  const isAdmin = useIsAdmin();
  
  // Only administrators should see these statistics
  if (!isAdmin) {
    return null;
  }
  
  return (
    <>
      <ReportCard
        title="Total Personnel"
        value={total.toString()}
        icon={<Users className="h-5 w-5" />}
        className="bg-white border-l-4 border-l-[#1e3a8a]"
      />
      <ReportCard
        title="Personnel Validés"
        value={validated.toString()}
        icon={<Users className="h-5 w-5" />}
        className="bg-white border-l-4 border-l-[#4ade80]"
      />
      <ReportCard
        title="Personnel En Attente"
        value={unvalidated.toString()}
        icon={<AlertTriangle className="h-5 w-5 text-amber-500" />}
        className={`bg-white border-l-4 border-l-amber-500 ${
          unvalidated > 0 ? "animate-pulse" : ""
        }`}
      />
    </>
  );
};

export default ProfileStatisticsCards;
