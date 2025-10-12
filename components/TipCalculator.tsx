'use client'
import React from 'react'

export default function TipCalculator() {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--grey-200)]">
      <h1 className="text-[28px] font-extrabold text-[var(--green-900)] tracking-[0.5em] mb-10 text-center">
        SPLI<br />TTER
      </h1>
        <div className=" bg-white rounded-2xl flex flex-col md:flex-row items-center md:justify-center gap-10 p-8 w-full max-w-[900px] mx-auto shadow-md">
            {/*TipSelection*/}
            {/*TipResult*/}
        </div>
    </div>
  );
}