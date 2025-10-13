"use client";

import React, { useState } from "react";
import TipSelection from "@/components/TipSelection";
import { TipResult } from "@/components/TipResult";
import useTipCalculator from "@/hooks/useTipCalculator"

export default function TipCalculator() {
    const { bill, setBill, people, setPeople, tipPercent, setTipPercent, result, reset } =
    useTipCalculator()

    const isInvalid = !people || Number(people) === 0;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--grey-200)]">
      <h1 className="text-[28px] font-extrabold text-[var(--green-900)] tracking-[0.5em] mb-10 text-center">
        SPLI<br />TTER
      </h1>
        <div className=" bg-white rounded-2xl flex flex-col items-center md:flex-row gap-10 p-8 w-full max-w-[900px] mx-auto shadow-md">
          <div className="w-full md:flex-1 flex items-center justify-center">
            <TipSelection
                bill={bill}
                onBillChange={setBill}
                tipPercent={tipPercent}  
                onTipChange={setTipPercent}
                people={people}
                onPeopleChange={setPeople}
                isInvalid={isInvalid}
              />
          </div>
          <div className="w-full md:flex-1 flex items-center justify-center">
          <TipResult
            tipAmount={result.tipAmountPerPerson}
            totalPerPerson={result.totalPerPerson}
            onReset={reset}
          />
        </div>
        </div>
    </div>
  );
}
