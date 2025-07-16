
import React from 'react';

export const EmptyTasksMessage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
      <p className="text-center">
        Aucune tâche enregistrée pour cette période.
      </p>
    </div>
  );
};
