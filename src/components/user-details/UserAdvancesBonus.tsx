
import React, { useState } from 'react';
import { Advance } from '@/types/Advance';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { AdvanceTable } from './advances/AdvanceTable';
import { AdvanceForm } from './advances/AdvanceForm';
import { AdvanceEditDialog } from './advances/AdvanceEditDialog';

interface UserAdvancesBonusProps {
  advances: Advance[];
  userId: string;
  isAdmin: boolean;
  totalAdvanceAmount: number;
  totalBonusAmount: number;
  handleAdvanceUpdate: (advanceId: string, newData: Partial<Advance>) => Promise<void>;
  handleAdvanceDelete: (advanceId: string) => Promise<void>;
  onRefresh?: () => void;
}

export const UserAdvancesBonus: React.FC<UserAdvancesBonusProps> = ({
  advances,
  userId,
  isAdmin,
  totalAdvanceAmount,
  totalBonusAmount,
  handleAdvanceUpdate,
  handleAdvanceDelete,
  onRefresh
}) => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingAdvance, setEditingAdvance] = useState<Advance | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEditAdvance = (advance: Advance) => {
    setEditingAdvance(advance);
    setIsEditDialogOpen(true);
  };
  
  const handleAddSuccess = () => {
    setIsAddDialogOpen(false);
    if (onRefresh) onRefresh();
  };

  const handleUpdateSuccess = async (advanceId: string, newData: Partial<Advance>) => {
    await handleAdvanceUpdate(advanceId, newData);
    setIsEditDialogOpen(false);
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Avances et Bonus</CardTitle>
        {isAdmin && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Ajouter
              </Button>
            </DialogTrigger>
            <DialogContent>
              <AdvanceForm
                userId={userId}
                onSuccess={handleAddSuccess}
                onCancel={() => setIsAddDialogOpen(false)}
                isSubmitting={isSubmitting}
                setIsSubmitting={setIsSubmitting}
              />
            </DialogContent>
          </Dialog>
        )}
      </CardHeader>
      <CardContent>
        <AdvanceTable
          advances={advances}
          isAdmin={isAdmin}
          totalAdvanceAmount={totalAdvanceAmount}
          totalBonusAmount={totalBonusAmount}
          onEdit={handleEditAdvance}
          onDelete={handleAdvanceDelete}
        />
        
        {/* Dialogue de modification */}
        <AdvanceEditDialog
          advance={editingAdvance}
          isOpen={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onSave={handleUpdateSuccess}
        />
      </CardContent>
    </Card>
  );
};
