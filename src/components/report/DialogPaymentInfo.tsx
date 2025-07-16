
import React from "react";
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
import { Button } from "@/components/ui/button";

interface DialogPaymentInfoProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  mobileMoneyName: string;
  transferNumber: string;
  setMobileMoneyName: (name: string) => void;
  setTransferNumber: (number: string) => void;
  onContinueExport: () => void;
}

export const DialogPaymentInfo = ({
  isOpen,
  setIsOpen,
  mobileMoneyName,
  transferNumber,
  setMobileMoneyName,
  setTransferNumber,
  onContinueExport
}: DialogPaymentInfoProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Modifier les informations de paiement</DialogTitle>
          <DialogDescription>
            Mettez à jour les informations avant l'exportation PDF
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="mobileMoney" className="text-right">
              Nom Mobile Money
            </Label>
            <Input
              id="mobileMoney"
              value={mobileMoneyName}
              onChange={(e) => setMobileMoneyName(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="transferNumber" className="text-right">
              Numéro de virement
            </Label>
            <Input
              id="transferNumber"
              value={transferNumber}
              onChange={(e) => setTransferNumber(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Annuler
          </Button>
          <Button onClick={onContinueExport}>Continuer l'exportation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
