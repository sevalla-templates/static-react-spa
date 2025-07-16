
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

interface PaymentInfoSectionProps {
  mobileMoneyNumber: string;
  paymentTransferNumber: string;
  setMobileMoneyNumber: (value: string) => void;
  setPaymentTransferNumber: (value: string) => void;
  readOnly?: boolean; // Added to control editability
}

export const PaymentInfoSection = ({
  mobileMoneyNumber,
  paymentTransferNumber,
  setMobileMoneyNumber,
  setPaymentTransferNumber,
  readOnly = false
}: PaymentInfoSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMobileMoneyNumber, setNewMobileMoneyNumber] = useState(mobileMoneyNumber);
  const [newPaymentTransferNumber, setNewPaymentTransferNumber] = useState(paymentTransferNumber);

  const openModal = () => {
    setNewMobileMoneyNumber(mobileMoneyNumber);
    setNewPaymentTransferNumber(paymentTransferNumber);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const saveChanges = () => {
    setMobileMoneyNumber(newMobileMoneyNumber);
    setPaymentTransferNumber(newPaymentTransferNumber);
    closeModal();
  };

  return (
    <>
      <Card className="mt-8 border-t-2 border-gray-300 pt-4 p-4 bg-gray-50">
        <h3 className="text-lg font-bold mb-2">Informations de paiement</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-l-4 border-blue-500 pl-3 py-1" data-mobile-money>
            <div className="text-sm text-gray-500">Nom (Mobile Money)</div>
            <div className="font-semibold">{mobileMoneyNumber}</div>
          </div>
          <div className="border-l-4 border-blue-500 pl-3 py-1" data-transfer-number>
            <div className="text-sm text-gray-500">Numéro de virement</div>
            <div className="font-semibold">{paymentTransferNumber}</div>
          </div>
        </div>
        {!readOnly && (
          <Button variant="outline" size="sm" className="mt-4" onClick={openModal}>
            Modifier les informations de paiement
          </Button>
        )}
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Modifier les informations</DialogTitle>
            <DialogDescription>
              Modifier les informations de paiement
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="mobileMoney" className="text-right">
                Nom Mobile Money
              </Label>
              <Input
                id="mobileMoney"
                value={newMobileMoneyNumber}
                onChange={(e) => setNewMobileMoneyNumber(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="transferNumber" className="text-right">
                Numéro de virement
              </Label>
              <Input
                id="transferNumber"
                value={newPaymentTransferNumber}
                onChange={(e) => setNewPaymentTransferNumber(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeModal}>
              Annuler
            </Button>
            <Button onClick={saveChanges}>Sauvegarder</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
