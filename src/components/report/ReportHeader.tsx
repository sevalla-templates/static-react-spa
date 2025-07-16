
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown } from "lucide-react";

interface ReportHeaderProps {
  viewMode: "semaine" | "mois";
  setViewMode: (mode: "semaine" | "mois") => void;
  periodStart: Date;
  periodEnd: Date;
  goPrevious: () => void;
  goNext: () => void;
  userName?: string;
  userMatricule?: string;
  onMonthSelect?: (monthIndex: number) => void;
  selectedMonthIndex?: number;
}

export const ReportHeader = ({
  viewMode,
  setViewMode,
  periodStart,
  periodEnd,
  goPrevious,
  goNext,
  userName,
  userMatricule,
  onMonthSelect,
  selectedMonthIndex = new Date().getMonth()
}: ReportHeaderProps) => {
  const formattedUserInfo = userName ? (userMatricule ? `${userName} - ${userMatricule}` : userName) : '';
  
  // Generate months for dropdown
  const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold text-gray-900 print-visible">
            Rapport mensuelle des tâches et honoraires - {format(periodStart, "MMMM yyyy", { locale: fr })}
          </h1>
          {formattedUserInfo && (
            <p className="text-sm text-gray-600">{formattedUserInfo}</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl text-gray-600 view-mode-text">
          Du {format(periodStart, "eee dd MMM", { locale: fr })} au {" "}
          {format(periodEnd, "eee dd MMM yyyy", { locale: fr })}
        </h2>
        <div className="flex space-x-2 print:hidden navigation-buttons">
          <Select
            value={selectedMonthIndex.toString()}
            onValueChange={(value) => {
              if (onMonthSelect) {
                onMonthSelect(parseInt(value));
              }
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sélectionner un mois" />
              <ChevronDown className="h-4 w-4 ml-2" />
            </SelectTrigger>
            <SelectContent>
              {months.map((month, index) => (
                <SelectItem key={index} value={index.toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
};
