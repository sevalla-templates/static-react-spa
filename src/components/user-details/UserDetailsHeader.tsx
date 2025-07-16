
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface UserDetailsHeaderProps {
  firstName?: string;
  lastName?: string;
}

export const UserDetailsHeader: React.FC<UserDetailsHeaderProps> = ({ 
  firstName, 
  lastName 
}) => {
  const navigate = useNavigate();
  
  return (
    <div className="mb-6">
      <Button 
        variant="outline" 
        onClick={() => navigate('/users')} 
        className="mb-4"
        size="sm"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour
      </Button>
      
      <h1 className="text-2xl font-bold">
        Détails de l'utilisateur: {firstName || 'Utilisateur'} {lastName || ''}
      </h1>
    </div>
  );
};
