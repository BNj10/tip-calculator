import React from "react";
import Image from "next/image"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"

interface TipSelectionProps {
  bill: number | string;
  onBillChange: (value: string) => void;
  people: number | string;
  onPeopleChange: (value: string) => void;
  tipPercent: number | string;
  onTipChange: (value: string) => void;
  isInvalid: boolean;
}

export default function TipSelection({
  bill,
  onBillChange,
  people,
  onPeopleChange,
  tipPercent,
  onTipChange,
  isInvalid,
}: TipSelectionProps) {
  const tipPercentages = [5, 10, 15, 25, 50];

  return (
    <div className="bg-white rounded-2xl p-6 space-y-10 w-full max-w-md shadow-sm">
      <div className="space-y-2">
        <Input
          type="number"
          placeholder="0"
          label="Bill"
          iconLeft={<Image src="/icon-dollar.svg" alt="Dollar" width={10} height={10} />}
          value={bill}
          onChange={(e) => onBillChange(e.target.value)}
        />
      </div>

      <div className="space-y-1">
         <label className="block text-sm font-bold text-[var(--grey-500)] mb-2">
            Select Tip %
          </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {tipPercentages.map((tip) => (
            <Button
              key={tip}
              variant="primary"
              isActive={String(tipPercent) === String(tip)}
              onClick={() => onTipChange(String(tip))}
            >
              {tip}%
            </Button>
          ))}
          <Input
            type="number"
            variant='secondary'
            placeholder='Custom'
            value={tipPercent}
            onChange={(e) => onTipChange(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Input
          type="number"
          placeholder="0"

          label="Number of People"
          variant={isInvalid ? "danger" : "primary"}
          error={isInvalid ? "Can't be zero" : undefined}
          iconLeft={<Image src="/icon-person.svg" alt="Person" width={10} height={10} />}
          value={people}
          onChange={(e) => {
            const value = e.target.value;
            if (Number(value) < 0) return;
            onPeopleChange(e.target.value);
          }}
        />
      </div>

    </div>
  );
}
