
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TotalsDisplayProps {
  totalHours: number;
  totalAmount: number;
  deductionPercent: number;
  setDeductionPercent: (value: number) => void;
  deductionAmount: number;
  subtotal: number;
  finalTotal: number;
  isAdmin: boolean;
  showOnlyFinalTotals?: boolean;
  showOnlyWeeklySubtotal?: boolean; 
  averageHourlyRate?: number;
}

export function TotalsDisplay({
  totalHours,
  totalAmount,
  deductionPercent,
  setDeductionPercent,
  deductionAmount,
  subtotal,
  finalTotal,
  isAdmin,
  showOnlyFinalTotals = false,
  showOnlyWeeklySubtotal = false,
  averageHourlyRate = 0,
}: TotalsDisplayProps) {
  const handleSelectChange = (value: string) => {
    setDeductionPercent(Number(value));
  };

  const deductionOptions = [
    { value: "0", label: "0%" },
    { value: "5", label: "5%" },
    { value: "10", label: "10%" },
    { value: "15", label: "15%" },
    { value: "20", label: "20%" },
    { value: "25", label: "25%" },
  ];

  return (
    <>
      {/* Hours and Total Amount */}
      <tr>
        <td colSpan={5} className="font-bold p-4">
          Heures Travaillées
        </td>
        <td className="text-right p-4">{totalHours.toFixed(2)}h</td>
      </tr>

      {/* Hourly Rate */}
      <tr>
        <td colSpan={5} className="font-bold p-4">
          Taux Horaire
        </td>
        <td className="text-right p-4">
          {/* Ensure averageHourlyRate is valid before using toFixed */}
          {typeof averageHourlyRate === 'number' ? averageHourlyRate.toFixed(2) : '0.00'} Ar
        </td>
      </tr>

      {/* Total Amount */}
      <tr>
        <td colSpan={5} className="font-bold p-4">
          Total Brut
        </td>
        <td className="text-right p-4">{totalAmount.toFixed(2)} Ar</td>
      </tr>
      {!showOnlyFinalTotals && !showOnlyWeeklySubtotal && (
        <>
          {/* Deduction */}
          <tr>
            <td colSpan={5} className="flex items-center gap-4 p-4">
              <span className="font-bold">Prélèvement</span>
              {isAdmin && (
                <div className="flex items-center gap-2">
                  <Select
                    value={deductionPercent.toString()}
                    onValueChange={handleSelectChange}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {deductionOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {!isAdmin && <span className="text-muted-foreground">({deductionPercent}%)</span>}
            </td>
            <td className="text-right p-4">
              {deductionAmount.toFixed(2)} Ar
            </td>
          </tr>

          {/* Subtotal */}
          <tr>
            <td colSpan={5} className="font-bold p-4">
              Sous-total
            </td>
            <td className="text-right p-4">{subtotal.toFixed(2)} Ar</td>
          </tr>
        </>
      )}
    </>
  );
}
