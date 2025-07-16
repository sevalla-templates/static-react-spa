
import { Table, TableFooter } from "@/components/ui/table";
import { TotalsDisplay } from "@/components/report/TotalsDisplay";

interface MonthlyFinalSummaryProps {
  totalHours: number;
  totalAmount: number;
  deductionPercent: number;
  setDeductionPercent: (value: number) => void;
  deductionAmount: number;
  subtotal: number;
  finalTotal: number;
  isAdmin: boolean;
  advancesByType: Record<string, any[]>;
  userHourlyRate?: number;
}

export function MonthlyFinalSummary({
  totalHours,
  totalAmount,
  deductionPercent,
  setDeductionPercent,
  deductionAmount,
  subtotal,
  finalTotal,
  isAdmin,
  advancesByType,
  userHourlyRate = 0,
}: MonthlyFinalSummaryProps) {
  // Calculate average hourly rate or use user's defined rate
  const averageHourlyRate = userHourlyRate || (totalHours > 0 ? totalAmount / totalHours : 0);

  // Calculate totals for advances and bonuses
  let totalAvances = 0;
  let totalBonus = 0;

  Object.entries(advancesByType).forEach(([type, advances]) => {
    const total = advances.reduce((sum: number, adv: any) => sum + adv.valeur, 0);
    if (type === "avance") {
      totalAvances = total;
    } else if (type === "bonus") {
      totalBonus = total;
    }
  });

  // Calculate the remaining amount to pay (after deduction and advances)
  const resteAPayer = subtotal - totalAvances + totalBonus;

  return (
    <div className="border rounded-md">
      {/* Main Financial Summary */}
      <Table>
        <TableFooter>
          {/* Display Totals (Hours worked, Hourly Rate, Total Gross) */}
          <TotalsDisplay
            totalHours={totalHours}
            totalAmount={totalAmount}
            deductionPercent={deductionPercent}
            setDeductionPercent={setDeductionPercent}
            deductionAmount={deductionAmount}
            subtotal={subtotal}
            finalTotal={finalTotal}
            isAdmin={isAdmin}
            showOnlyFinalTotals={true}
            averageHourlyRate={averageHourlyRate}
          />

          {/* Afficher clairement la déduction de 5% */}
          <tr>
            <td colSpan={5} className="font-bold p-4">
              À déduire ({deductionPercent}%)
            </td>
            <td className="text-right font-bold p-4">
              {deductionAmount.toFixed(2)} Ar
            </td>
          </tr>

          {/* Display individual advances and bonuses with their motifs */}
          {Object.entries(advancesByType).flatMap(([type, advances]) => {
            // Skip if there are no advances of this type
            if (advances.length === 0) return [];
            
            return advances.map((advance: any) => (
              <tr key={advance.id}>
                <td colSpan={5} className="font-bold p-4">
                  {type === "avance" ? " " : " "}{advance.motif}
                </td>
                <td className="text-right font-bold p-4">
                  {type === "avance" ? "-" : "+"}
                  {advance.valeur.toFixed(2)} Ar
                </td>
              </tr>
            ));
          })}

          {/* Display "Reste à Payer" */}
          <tr className="bg-muted/50">
            <td colSpan={5} className="font-bold p-4 text-lg">
              Total à Payer
            </td>
            <td className="text-right p-4 text-lg font-bold">
              {finalTotal.toFixed(2)} Ar
            </td>
          </tr>
        </TableFooter>
      </Table>
    </div>
  );
}
