
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface MonthlyReportHeaderProps {
  viewMode: "semaine" | "mois";
  periodStart: Date;
}

export const MonthlyReportHeader = ({ viewMode, periodStart }: MonthlyReportHeaderProps) => {
  if (viewMode !== "mois") return null;
  
  const monthName = format(periodStart, 'MMMM yyyy', { locale: fr });
  
  return (
    <div className="mb-6 text-center">
      <h1 className="text-2xl font-bold uppercase">RAPPORT MENSUELLE DES TÂCHES ET HONORAIRES</h1>
      <h2 className="text-xl font-semibold">{monthName}</h2>
    </div>
  );
};
