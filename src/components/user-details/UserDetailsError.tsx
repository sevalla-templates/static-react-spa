
import React from 'react';
import AdminPanelContainer from '@/components/admin/AdminPanelContainer';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

export const UserDetailsError: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <AdminPanelContainer title="Utilisateur non trouvé">
      <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
        <div className="rounded-full bg-red-100 p-4 text-red-500">
          <AlertCircle size={48} />
        </div>
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">L'utilisateur demandé n'existe pas ou a été supprimé</h3>
          <p className="text-muted-foreground">Veuillez vérifier le lien ou retourner à la liste des utilisateurs</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button 
            onClick={() => navigate('/users')} 
            variant="default"
          >
            Retour à la liste des utilisateurs
          </Button>
          <Button 
            onClick={() => navigate('/dashboard')}
            variant="outline"
          >
            Aller au tableau de bord
          </Button>
        </div>
      </div>
    </AdminPanelContainer>
  );
};
