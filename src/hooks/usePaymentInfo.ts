
import { useState } from "react";

export function usePaymentInfo(initialMobileMoneyNumber: string | null, initialTransferNumber: string | null) {
  const [mobileMoneyNumber, setMobileMoneyNumber] = useState<string>(initialMobileMoneyNumber || "123456789");
  const [paymentTransferNumber, setPaymentTransferNumber] = useState<string>(initialTransferNumber || "987654321");
  const [isModified, setIsModified] = useState(false);

  return {
    mobileMoneyNumber,
    paymentTransferNumber,
    setMobileMoneyNumber,
    setPaymentTransferNumber,
    isModified,
    setIsModified
  };
}
