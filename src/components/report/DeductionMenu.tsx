
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface DeductionMenuProps {
  value: number;
  onValueChange: (value: number) => void;
}

export function DeductionMenu({ value, onValueChange }: DeductionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className="h-7 gap-1 text-sm"
        >
          {value}%
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-20">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => onValueChange(option)}
            className="justify-center"
          >
            {option}%
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
