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

    const peopleProvided = String(people).trim() !== '';
    const billProvided = String(bill).trim() !== '';

    if (!peopleProvided || !billProvided) {
      return { tipAmountPerPerson: 0, totalPerPerson: 0 };
    }

    const billNum = parse(bill);
    const peopleNum = Math.floor(parse(people)); 

    if (peopleNum <= 0) {
      return { tipAmountPerPerson: 0, totalPerPerson: 0 };
    }

    const tipPct = parse(tipPercent);

    const hasTip =
      tipPercent !== '' &&
      tipPercent !== null &&
      tipPercent !== undefined &&
      tipPct > 0;

    if (!hasTip) {
      const totalPerPerson = billNum / peopleNum;
      return {
        tipAmountPerPerson: 0,
        totalPerPerson,
      };
    }

    const tipTotal = (billNum * tipPct) / 100;
    const tipAmountPerPerson = tipTotal / peopleNum;
    const totalPerPerson = (billNum + tipTotal) / peopleNum;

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