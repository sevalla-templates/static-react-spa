
import { useState } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { toast } from "@/components/ui/use-toast";
import { ExportButtons } from "@/components/report/ExportButtons";
import { DialogPaymentInfo } from "@/components/report/DialogPaymentInfo";
import { generatePdf } from "@/utils/pdfExportUtils";

interface PdfExportProps {
  viewMode: "semaine" | "mois";
  periodStart: Date;
}

export const PdfExport = ({ viewMode, periodStart }: PdfExportProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mobileMoneyName, setMobileMoneyName] = useState("");
  const [transferNumber, setTransferNumber] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  const handlePrint = () => window.print();

  const openPaymentDialog = () => {
    const mobileMoneyElement = document.querySelector("[data-mobile-money]");
    const transferNumberElement = document.querySelector("[data-transfer-number]");

    if (mobileMoneyElement) {
      setMobileMoneyName(mobileMoneyElement.textContent?.split(":")[1]?.trim() || "");
    }

    if (transferNumberElement) {
      setTransferNumber(transferNumberElement.textContent?.split(":")[1]?.trim() || "");
    }

    setIsDialogOpen(true);
  };

  const updatePaymentInfo = () => {
    const mobileMoneyElement = document.querySelector("[data-mobile-money]");
    const transferNumberElement = document.querySelector("[data-transfer-number]");

    if (mobileMoneyElement) {
      mobileMoneyElement.textContent = `Nom (Mobile Money) : ${mobileMoneyName}`;
    }

    if (transferNumberElement) {
      transferNumberElement.textContent = `Numéro de virement : ${transferNumber}`;
    }

    setIsDialogOpen(false);
    exportToPdf();
  };

  const exportToPdf = async () => {
    setIsExporting(true);
    
    try {
      const filename = `rapport-mois-${format(periodStart, "dd-MM-yyyy", { locale: fr })}.pdf`;
      await generatePdf("weekly-report", filename);
      
      toast({
        title: "Exportation réussie",
        description: "Le rapport a été exporté en PDF avec succès"
      });
    } catch (error) {
      console.error("Erreur PDF:", error);
      toast({
        title: "Erreur d'exportation",
        description: "Impossible d'exporter le rapport",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <ExportButtons 
        handlePrint={handlePrint}
        openPaymentDialog={openPaymentDialog}
        isExporting={isExporting}
      />

      <DialogPaymentInfo
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        mobileMoneyName={mobileMoneyName}
        transferNumber={transferNumber}
        setMobileMoneyName={setMobileMoneyName}
        setTransferNumber={setTransferNumber}
        onContinueExport={updatePaymentInfo}
      />
    </>
  );
};
