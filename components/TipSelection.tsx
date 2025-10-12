import React from "react";

interface TipSelectionProps {
  bill: number | string;
  onBillChange: (value: string) => void;
  people: number | string;
  onPeopleChange: (value: string) => void;
  tipPercent: number | null;
  onTipChange: (value: number) => void;
}

export default function TipSelection({
  bill,
  onBillChange,
  people,
  onPeopleChange,
  tipPercent,
  onTipChange,
}: TipSelectionProps) {
  const tipPercentages = [5, 10, 15, 25, 50];

  return (
    <div className="bg-white rounded-2xl p-6 space-y-6 w-full max-w-md shadow-sm">
      {/* BILL INPUT */}
      <div className="space-y-2">
        {/*Input*/}
      </div>

      {/* SELECT TIP */}
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-3">
          {/* Tip Buttons*/}

          {/* Custom Input*/}
        </div>
      </div>

      {/* NUMBER OF PEOPLE */}
      <div className="space-y-2">
        {/* Input*/}
      </div>
    </div>
  );
}
