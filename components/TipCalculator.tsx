"use client";

import React, { useState } from "react";
import TipSelection from "@/components/TipSelection";
import { TipResult } from "@/components/TipResult";

export default function TipCalculator() {
  const [bill, setBill] = useState<number | string>("");
  const [tip, setTip] = useState<number | string>("");
  const [people, setPeople] = useState<number | string>("");

  const handleReset = () => {
    setBill("");
    setTip("");
    setPeople("");
  };
  const isInvalid = !people || Number(people) === 0;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--grey-200)]">
      <h1 className="text-[28px] font-extrabold text-[var(--green-900)] tracking-[0.5em] mb-10 text-center">
        SPLI<br />TTER
      </h1>
        <div className=" bg-white rounded-2xl flex flex-col md:flex-row gap-10 p-8 w-full max-w-[900px] mx-auto shadow-md">
          <div className="flex-1">
            <TipSelection
                bill={bill}
                onBillChange={setBill}
                tipPercent={tip}  
                onTipChange={setTip}
                people={people}
                onPeopleChange={setPeople}
                isInvalid={isInvalid}
              />
          </div>
          <div className="flex-1">
          <TipResult onReset={handleReset} />
        </div>
        </div>
    </div>
  );
}
