
import { Advance } from "@/types/Advance";
import { TableCell, TableRow } from "@/components/ui/table";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface AdvancesDisplayProps {
  weeklyAdvances: Advance[];
  advancesByType: Record<string, Advance[]>;
}

export function AdvancesDisplay({ weeklyAdvances, advancesByType }: AdvancesDisplayProps) {
  if (weeklyAdvances.length === 0) return null;
  
  return (
    <>
      {/* Display advances/bonus grouped by type */}
      {Object.entries(advancesByType).map(([type, groupAdvances]) => (
        <TableRow key={type} className="bg-gray-50">
          <TableCell colSpan={6} className="font-semibold py-2">
            {type === 'avance' ? 'Avances' : 'Bonus'}:
          </TableCell>
        </TableRow>
      ))}
      
      {/* Display individual advances */}
      {weeklyAdvances.map((advance) => (
        <TableRow key={advance.id}>
          <TableCell colSpan={5} className="text-gray-600">
            <div className="flex flex-col">
              <div>
                <span className="font-semibold">
                  {advance.type === 'avance' ? 'Avance' : 'Bonus'}:
                </span> {advance.motif}
              </div>
              <div className="text-xs">
                Date: {format(new Date(advance.createdat), 'dd/MM/yyyy', { locale: fr })}
              </div>
              {advance.user_first_name && (
                <div className="text-xs">
                  Par: {advance.user_first_name} {advance.user_last_name}
                </div>
              )}
            </div>
          </TableCell>
          <TableCell className="text-right text-gray-600">
            {advance.type === 'avance' ? '-' : '+'}{advance.valeur.toFixed(2)} Ar
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}
