
import React, { useMemo } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface MonthSelectorProps {
  selectedMonth: Date;
  onMonthChange: (month: Date) => void;
}

export const MonthSelector: React.FC<MonthSelectorProps> = ({ 
  selectedMonth, 
  onMonthChange 
}) => {
  // Générer les options des mois (6 mois précédents et 6 mois suivants)
  const monthOptions = useMemo(() => {
    const options = [];
    const currentDate = new Date();
    
    // Ajouter 6 mois en arrière
    for (let i = -6; i <= 6; i++) {
      const date = new Date(currentDate);
      date.setMonth(currentDate.getMonth() + i);
      options.push({
        value: format(date, 'yyyy-MM'),
        label: format(date, 'MMMM yyyy', { locale: fr }),
      });
    }
    
    return options;
  }, []);

  const handleMonthChange = (value: string) => {
    const [year, month] = value.split('-');
    const date = new Date();
    date.setFullYear(parseInt(year));
    date.setMonth(parseInt(month) - 1);
    onMonthChange(date);
    console.log('Month changed to:', format(date, 'MMMM yyyy', { locale: fr }));
  };

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold mb-2">Filtrer par mois</h2>
      <Select 
        value={format(selectedMonth, 'yyyy-MM')}
        onValueChange={handleMonthChange}
      >
        <SelectTrigger className="w-[240px]">
          <SelectValue placeholder="Sélectionner un mois" />
        </SelectTrigger>
        <SelectContent>
          {monthOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
