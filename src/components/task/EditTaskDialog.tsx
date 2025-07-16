
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface EditTaskDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  formValues: {
    date: string;
    description: string;
    observations: string;
    company: string;
    hoursworked: string;
    hourlyrate: string;
  };
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  showHourlyRate?: boolean;
  defaultHourlyRate?: number;
}

export function EditTaskDialog({
  isOpen,
  onOpenChange,
  formValues,
  onFormChange,
  onSubmit,
  isSubmitting = false,
  showHourlyRate = false,
  defaultHourlyRate = 0,
}: EditTaskDialogProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Modifier la Tâche</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              name="date"
              value={formValues.date}
              onChange={onFormChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formValues.description}
              onChange={onFormChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="observations">Observations</Label>
            <Textarea
              id="observations"
              name="observations"
              value={formValues.observations}
              onChange={onFormChange}
              placeholder="Observations (facultatif)"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Entreprise</Label>
            <Input
              id="company"
              name="company"
              value={formValues.company}
              onChange={onFormChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hoursworked">Heures travaillées</Label>
            <Input
              id="hoursworked"
              name="hoursworked"
              type="number"
              step="0.5"
              min="0"
              value={formValues.hoursworked}
              onChange={onFormChange}
              required
            />
          </div>

          {showHourlyRate && (
            <div className="space-y-2">
              <Label htmlFor="hourlyrate">
                Taux horaire (Ar)
                {defaultHourlyRate > 0 && formValues.hourlyrate === '' && (
                  <span className="text-sm text-muted-foreground ml-2">
                    (Par défaut: {defaultHourlyRate} Ar/h)
                  </span>
                )}
              </Label>
              <Input
                id="hourlyrate"
                name="hourlyrate"
                type="number"
                step="0.01"
                min="0"
                value={formValues.hourlyrate}
                onChange={onFormChange}
                placeholder={defaultHourlyRate > 0 ? `${defaultHourlyRate}` : ''}
              />
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Annuler
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Enregistrement...' : 'Sauvegarder'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
