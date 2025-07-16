
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { PaymentInfoSection } from '@/components/report/PaymentInfoSection';
import { UserProfile as UserProfileType } from '@/hooks/useUserDetails';
import { adminGuard } from '@/utils/adminGuard';

interface UserProfileProps {
  profile: UserProfileType;
  isAdmin: boolean;
  statistics: {
    totalTaskHours: number;
    totalTaskAmount: number;
    totalAdvanceAmount: number;
    totalBonusAmount: number;
    tasksCount: number;
  };
  showReportDialog: boolean;
  setShowReportDialog: (show: boolean) => void;
  mobileMoneyNumber: string;
  setMobileMoneyNumber: (value: string) => void;
  paymentTransferNumber: string;
  setPaymentTransferNumber: (value: string) => void;
  generateReport: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  profile,
  isAdmin,
  statistics,
  showReportDialog,
  setShowReportDialog,
  mobileMoneyNumber,
  setMobileMoneyNumber,
  paymentTransferNumber,
  setPaymentTransferNumber,
  generateReport
}) => {
  const getInitials = () => {
    if (profile?.first_name && profile?.last_name) {
      return `${profile.first_name[0]}${profile.last_name[0]}`;
    } else if (profile?.first_name) {
      return profile.first_name[0];
    } else if (profile?.email) {
      return profile?.email[0].toUpperCase();
    }
    return "U";
  };
  
  const getFullName = () => {
    if (profile?.first_name && profile?.last_name) {
      return `${profile.first_name} ${profile.last_name}`;
    } else if (profile?.first_name) {
      return profile.first_name;
    } else {
      return "Utilisateur";
    }
  };

  const handleGenerateReportClick = () => {
    adminGuard(isAdmin, () => {
      setShowReportDialog(true);
    }, "Seul l'administrateur peut générer des rapports");
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <Avatar className="w-24 h-24 mx-auto">
          {profile.profile_photo ? (
            <AvatarImage src={profile.profile_photo} alt={getFullName()} />
          ) : (
            <AvatarFallback className="text-2xl bg-primary text-white">
              {getInitials()}
            </AvatarFallback>
          )}
        </Avatar>
        <CardTitle className="mt-4">{getFullName()}</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="space-y-2">
          {isAdmin && profile.email && (
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd>{profile.email}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-muted-foreground">Rôle</dt>
            <dd className="capitalize">{profile.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Matricule</dt>
            <dd>{profile.matricule || "Non attribué"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Téléphone</dt>
            <dd>{profile.phone_number || "Non renseigné"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Statut</dt>
            <dd>
              {profile.is_validated ? (
                <span className="text-green-600">Validé</span>
              ) : (
                <span className="text-red-600">Non validé</span>
              )}
            </dd>
          </div>
        </dl>

        {/* Statistics summary */}
        <div className="mt-4 pt-4 border-t">
          <h3 className="text-sm font-medium mb-2">Resumé Rapport</h3>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between">
              <dt>Nombre de tâches:</dt>
              <dd className="font-medium">{statistics.tasksCount}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Total heures:</dt>
              <dd className="font-medium">{statistics.totalTaskHours}h</dd>
            </div>
            <div className="flex justify-between">
              <dt>Total avances:</dt>
              <dd className="font-medium text-red-600">{statistics.totalAdvanceAmount.toFixed(2)} Ar</dd>
            </div>
            <div className="flex justify-between">
              <dt>Autre:</dt>
              <dd className="font-medium text-green-600">{statistics.totalBonusAmount.toFixed(2)} Ar</dd>
            </div>
            <div className="flex justify-between">
              <dt>Total</dt>
              <dd className="font-medium">{statistics.totalTaskAmount.toFixed(2)} Ar</dd>
            </div>
            <div className="flex justify-between">
              <dt>Reste à payer</dt>
              <dd className="font-medium">{statistics.totalTaskAmount+statistics.totalBonusAmount-statistics.totalAdvanceAmount-((statistics.totalTaskAmount*5)/100)} Ar</dd>
            </div>
          </dl>
        </div>

        {/* Report generation button */}
        <div className="mt-4 pt-4 border-t">
          <h3 className="text-sm font-medium mb-2">Rapport</h3>
          <div className="grid gap-2">
            <Button 
              onClick={handleGenerateReportClick}
              className="w-full"
              size="sm"
            >
              <FilePlus className="mr-2 h-4 w-4" />
              Générer rapport
            </Button>
          </div>
          
          <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Configuration du rapport</DialogTitle>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground mb-4">
                  Configurez les informations de paiement pour le rapport de {getFullName()}
                </p>
                <PaymentInfoSection 
                  mobileMoneyNumber={mobileMoneyNumber}
                  paymentTransferNumber={paymentTransferNumber}
                  setMobileMoneyNumber={setMobileMoneyNumber}
                  setPaymentTransferNumber={setPaymentTransferNumber}
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowReportDialog(false)}>Annuler</Button>
                <Button onClick={() => {
                  generateReport();
                  setShowReportDialog(false);
                }}>Générer le rapport</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};
