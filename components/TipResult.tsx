import React from "react";
import { cn } from "@/lib/util";

interface TipResultProps {
  tipAmount?: number;
  totalPerPerson?: number;
  onReset?: () => void;
}

export const TipResult: React.FC<TipResultProps> = ({
  tipAmount = 0.0,
  totalPerPerson = 0.0,
  onReset,
}) => {
  return (
    <div
      className={cn(
        "bg-[var(--green-900)] text-white rounded-2xl p-6 flex flex-col justify-between"
      )}
    >
      {/* Top Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-[var(--grey-300)]">Tip Amount</p>
            <p className="text-xs text-[var(--grey-400)]">/ person</p>
          </div>
          <p className="text-4xl font-bold text-[var(--green-400)]">
            ${tipAmount.toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-[var(--grey-300)]">Total</p>
            <p className="text-xs text-[var(--grey-400)]">/ person</p>
          </div>
          <p className="text-4xl font-bold text-[var(--green-400)]">
            ${totalPerPerson.toFixed(2)}
          </p>
        </div>
      </div>
      {/* Bottom Section */}
      </div>
  );
};
