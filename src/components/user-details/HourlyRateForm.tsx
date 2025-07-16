
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { adminGuard } from '@/utils/adminGuard';

interface HourlyRateFormProps {
  userId: string;
  currentRate?: number;
  onUpdate?: () => void;
}

export const HourlyRateForm: React.FC<HourlyRateFormProps> = ({ userId, currentRate = 0, onUpdate }) => {
  const [hourlyRate, setHourlyRate] = useState(currentRate);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    
    try {
      // 1. Mettre à jour le taux horaire dans le profil de l'utilisateur
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ hourly_rate: hourlyRate })
        .eq('id', userId);
        
      if (profileError) throw profileError;
      
      // 2. Mettre à jour le taux horaire dans toutes les tâches existantes de l'utilisateur
      const { error: tasksError } = await supabase
        .from('tasks')
        .update({ hourlyrate: hourlyRate })
        .eq('userid', userId);
        
      if (tasksError) throw tasksError;
      
      toast.success('Taux horaire mis à jour avec succès pour toutes les tâches');
      if (onUpdate) onUpdate();
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour du taux horaire:', error);
      toast.error('Erreur lors de la mise à jour: ' + (error.message || 'Erreur inconnue'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Modifier le taux horaire</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="grid gap-4">
            <div className="flex items-center gap-4">
              <Input 
                type="number" 
                value={hourlyRate || ''} 
                onChange={(e) => setHourlyRate(parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                placeholder="Taux horaire"
                className="flex-1"
                disabled={isSubmitting}
              />
              <span className="text-sm font-medium whitespace-nowrap">Ar / heure</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
