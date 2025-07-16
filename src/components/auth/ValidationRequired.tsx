
import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/hooks/useAuth";

const ValidationRequired = () => {
  const { signOut } = useAuth();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <Alert variant="destructive" className="mb-6 max-w-md">
        <AlertTriangle className="h-5 w-5" />
        <AlertTitle className="text-lg font-semibold">Accès Restreint</AlertTitle>
        <AlertDescription className="mt-2">
          Votre compte n'a pas encore été validé. Merci de patienter, un administrateur va valider votre compte prochainement.
        </AlertDescription>
      </Alert>
      
      <Button variant="default" onClick={signOut}>
        Déconnexion
      </Button>
    </div>
  );
};

export default ValidationRequired;
