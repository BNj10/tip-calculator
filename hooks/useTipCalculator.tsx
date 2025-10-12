'use client'

import React, { useState } from 'react'
export type TipResult = {
  tipAmountPerPerson: number;
  totalPerPerson: number;
};

export default function useTipCalculator(initial?: {
  bill?: number | string;
  people?: number | string;
  tipPercent?: number | string;
}) {
  const { bill: b = '', people: p = '', tipPercent: t = '' } = initial ?? {};

  const [bill, setBill] = useState<number | string>(b);
  const [people, setPeople] = useState<number | string>(p);
  const [tipPercent, setTipPercent] = useState<number | string>(t);

  const parse = (v: number | string) =>
    typeof v === 'number' ? v : Number(String(v).replace(/[^0-9.]/g, '')) || 0;

  const calc = React.useMemo<TipResult>(() => {
    const billNum = parse(bill);
    const peopleNum = Math.max(1, Math.floor(parse(people))); 
    const tipPct = parse(tipPercent);

    const tipTotal = (billNum * tipPct) / 100;
    const tipAmountPerPerson = peopleNum > 0 ? tipTotal / peopleNum : 0;
    const totalPerPerson = peopleNum > 0 ? (billNum + tipTotal) / peopleNum : 0;

    return {
      tipAmountPerPerson,
      totalPerPerson,
    };
  }, [bill, people, tipPercent]);

  const reset = () => {
    setBill('');
    setPeople('');
    setTipPercent('');
  };

  return {
    bill,
    setBill,
    people,
    setPeople,
    tipPercent,
    setTipPercent,
    result: calc,
    reset,
  };
}