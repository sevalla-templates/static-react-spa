
import { TableCell, TableRow } from "@/components/ui/table";

interface ReportTableStateProps {
  loading: boolean;
  isEmpty: boolean;
}

export function ReportTableState({ loading, isEmpty }: ReportTableStateProps) {
  if (loading) {
    return (
      <TableRow>
        <TableCell colSpan={6} className="text-center py-8">
          Chargement des données...
        </TableCell>
      </TableRow>
    );
  }
  
  if (isEmpty) {
    return (
      <TableRow>
        <TableCell colSpan={6} className="text-center py-8">
          Aucune tâche pour cette période
        </TableCell>
      </TableRow>
    );
  }
  
  return null;
}
