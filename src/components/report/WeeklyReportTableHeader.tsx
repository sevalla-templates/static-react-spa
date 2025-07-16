
import { TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function WeeklyReportTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Période</TableHead>
        <TableHead>Tâche effectuées</TableHead>
        <TableHead>Autre observation</TableHead>
        <TableHead>Heure</TableHead>
        <TableHead>Entreprise</TableHead>
        {/* <TableHead>Taux horaire</TableHead> */}
      </TableRow>
    </TableHeader>
  );
}
