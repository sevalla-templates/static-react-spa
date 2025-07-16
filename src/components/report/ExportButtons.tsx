
import React from "react";
import { Printer, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ExportButtonsProps {
  handlePrint: () => void;
  openPaymentDialog: () => void;
  isExporting: boolean;
}

export const ExportButtons = ({
  handlePrint,
  openPaymentDialog,
  isExporting
}: ExportButtonsProps) => {
  return (
    <div className="flex justify-end mt-6 space-x-4 print:hidden">
      <Button variant="outline" onClick={handlePrint} className="flex items-center">
        <Printer className="mr-2 h-4 w-4" />
        Imprimer
      </Button>
      <Button onClick={openPaymentDialog} disabled={isExporting} className="flex items-center">
        <FileDown className="mr-2 h-4 w-4" />
        {isExporting ? "Exportation en cours..." : "Exporter PDF"}
      </Button>
    </div>
  );
};
