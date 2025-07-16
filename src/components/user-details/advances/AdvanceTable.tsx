
import React from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Advance } from '@/types/Advance';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';

interface AdvanceTableProps {
  advances: Advance[];
  isAdmin: boolean;
  totalAdvanceAmount: number;
  totalBonusAmount: number;
  onEdit: (advance: Advance) => void;
  onDelete: (advanceId: string) => void;
}

export const AdvanceTable: React.FC<AdvanceTableProps> = ({
  advances,
  isAdmin,
  totalAdvanceAmount,
  totalBonusAmount,
  onEdit,
  onDelete
}) => {
  if (advances.length === 0) {
    return (
      <p className="text-center py-4 text-muted-foreground">
        Aucune avance ou bonus enregistré pour cet utilisateur.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Motif</TableHead>
            <TableHead>Valeur</TableHead>
            {isAdmin && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {advances.map((advance) => (
            <TableRow 
              key={advance.id} 
              className={advance.type === 'avance' ? 'text-red-600' : 'text-green-600'}
            >
              <TableCell>{format(new Date(advance.createdat), 'dd/MM/yyyy', { locale: fr })}</TableCell>
              <TableCell className="capitalize font-medium">
                {advance.type === 'avance' ? 'Avance' : 'Bonus'}
              </TableCell>
              {/* <TableCell>{advance.motif}</TableCell> */}
              <TableCell>Autre:</TableCell>

              <TableCell className="font-medium">{advance.valeur.toFixed(2)} Ar</TableCell>
              {isAdmin && (
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0"
                      onClick={() => onEdit(advance)}
                    >
                      <Pencil className="h-4 w-4" />
                      <span className="sr-only">Modifier</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => {
                        if (window.confirm(`Êtes-vous sûr de vouloir supprimer cette ${advance.type === 'avance' ? 'avance' : 'bonus'} ?`)) {
                          onDelete(advance.id);
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Supprimer</span>
                    </Button>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
        <tfoot>
          <TableRow className="bg-muted/50">
            <TableCell colSpan={2} className="font-medium">Total Avances</TableCell>
            <TableCell colSpan={isAdmin ? 3 : 2} className="font-medium text-red-600">
              {totalAdvanceAmount.toFixed(2)} Ar
            </TableCell>
          </TableRow>
          <TableRow className="bg-muted/50">
            <TableCell colSpan={2} className="font-medium">Autre</TableCell>
            <TableCell colSpan={isAdmin ? 3 : 2} className="font-medium text-green-600">
              {totalBonusAmount.toFixed(2)} Ar
            </TableCell>
          </TableRow>
        </tfoot>
      </Table>
    </div>
  );
};
