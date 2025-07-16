
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

interface AdvanceFormProps {
  userId: string;
  onSuccess: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
  setIsSubmitting: (value: boolean) => void;
}

export const AdvanceForm: React.FC<AdvanceFormProps> = ({ 
  userId, 
  onSuccess, 
  onCancel,
  isSubmitting,
  setIsSubmitting
}) => {
  const [formData, setFormData] = useState({
    type: 'avance',
    motif: '',
    valeur: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'valeur' ? parseFloat(value) || 0 : value
    }));
  };

  const handleTypeChange = (type: string) => {
    setFormData(prev => ({
      ...prev,
      type
    }));
  };

  const handleSubmit = async () => {
    if (!formData.motif || formData.valeur <= 0) {
      toast.error('Veuillez remplir tous les champs correctement');
      return;
    }

    setIsSubmitting(true);
    
    try {
      console.log("Ajout d'avance/bonus avec les données:", {
        type: formData.type,
        motif: formData.motif,
        valeur: formData.valeur,
        userid: userId
      });
      
      const { data, error } = await supabase
        .from('avance_bonus')
        .insert({
          type: formData.type,
          motif: formData.motif,
          valeur: formData.valeur,
          userid: userId
        })
        .select();
        
      if (error) {
        console.error("Erreur d'insertion Supabase:", error);
        throw error;
      }
      
      console.log("Avance/bonus ajouté avec succès:", data);
      toast.success(`${formData.type === 'avance' ? 'Avance' : 'Bonus'} ajouté avec succès`);
      
      // Reset form & notify parent
      setFormData({
        type: 'avance',
        motif: '',
        valeur: 0,
      });
      
      onSuccess();
    } catch (error: any) {
      console.error("Erreur lors de l'ajout:", error);
      toast.error("Erreur lors de l'ajout: " + (error.message || "Erreur inconnue"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <label className="text-right">Type:</label>
        <div className="col-span-3 flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="avance"
              checked={formData.type === 'avance'}
              onChange={() => handleTypeChange('avance')}
            />
            Avance
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              value="bonus"
              checked={formData.type === 'bonus'}
              onChange={() => handleTypeChange('bonus')}
            />
            Bonus
          </label>
        </div>
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <label className="text-right">Motif:</label>
        <input
          name="motif"
          className="col-span-3 p-2 border rounded"
          value={formData.motif}
          onChange={handleChange}
          placeholder="Motif de l'avance ou du bonus"
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <label className="text-right">Valeur (Ar):</label>
        <input
          name="valeur"
          className="col-span-3 p-2 border rounded"
          type="number"
          min="0"
          step="0.01"
          value={formData.valeur || ''}
          onChange={handleChange}
          placeholder="0"
        />
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Annuler
        </Button>
        <Button 
          type="button" 
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Ajout en cours...' : 'Ajouter'}
        </Button>
      </div>
    </div>
  );
};
