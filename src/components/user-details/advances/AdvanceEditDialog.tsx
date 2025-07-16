
import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Advance } from '@/types/Advance';

interface AdvanceEditDialogProps {
  advance: Advance | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (advanceId: string, newData: Partial<Advance>) => Promise<void>;
}

export const AdvanceEditDialog: React.FC<AdvanceEditDialogProps> = ({
  advance,
  isOpen,
  onOpenChange,
  onSave
}) => {
  if (!advance) return null;

  const handleSave = () => {
    const motifElement = document.getElementById(`motif-${advance.id}`) as HTMLInputElement;
    const valeurElement = document.getElementById(`valeur-${advance.id}`) as HTMLInputElement;
    const typeElement = document.querySelector(`input[name="type-${advance.id}"]:checked`) as HTMLInputElement;
    
    if (motifElement && valeurElement && typeElement) {
      onSave(advance.id, {
        motif: motifElement.value,
        valeur: parseFloat(valeurElement.value),
        type: typeElement.value,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifier {advance.type === 'avance' ? "l'avance" : "le bonus"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor={`motif-${advance.id}`} className="text-right">Motif:</label>
            <input
              id={`motif-${advance.id}`}
              defaultValue={advance.motif}
              className="col-span-3 p-2 border rounded"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor={`valeur-${advance.id}`} className="text-right">Valeur (Ar):</label>
            <input
              id={`valeur-${advance.id}`}
              type="number"
              defaultValue={advance.valeur}
              className="col-span-3 p-2 border rounded"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label className="text-right">Type:</label>
            <div className="col-span-3 flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`type-${advance.id}`}
                  value="avance"
                  defaultChecked={advance.type === 'avance'}
                />
                Avance
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`type-${advance.id}`}
                  value="bonus"
                  defaultChecked={advance.type === 'bonus'}
                />
                Bonus
              </label>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => onOpenChange(false)}
          >
            Annuler
          </Button>
          <Button 
            type="button" 
            onClick={handleSave}
          >
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
