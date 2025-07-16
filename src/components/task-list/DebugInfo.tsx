
import React from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface DebugInfoProps {
  filteredTasksCount: number;
  weeklyGroupsCount: number;
  selectedMonth: Date;
}

export const DebugInfo: React.FC<DebugInfoProps> = ({ 
  filteredTasksCount, 
  weeklyGroupsCount, 
  selectedMonth 
}) => {
  return (
    <div className="mb-4 p-3 bg-gray-100 rounded text-sm">
      <p>Debug: {filteredTasksCount} tâches trouvées pour {format(selectedMonth, 'MMMM yyyy', { locale: fr })}</p>
      <p>Groupes de semaines: {weeklyGroupsCount}</p>
    </div>
  );
};
