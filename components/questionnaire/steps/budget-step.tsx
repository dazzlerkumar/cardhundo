"use client";

import { StepHeader } from "../step-header";

interface BudgetStepProps {
  budgetRange: [number, number];
  onUpdate: (data: Partial<{ budgetRange: [number, number] }>) => void;
}

const BUDGET_OPTIONS = [
  { label: "Under 10 Lakh", value: [0, 1000000] as [number, number] },
  { label: "10 - 20 Lakh", value: [1000000, 2000000] as [number, number] },
  { label: "20 - 40 Lakh", value: [2000000, 4000000] as [number, number] },
  { label: "40 - 75 Lakh", value: [4000000, 7500000] as [number, number] },
  { label: "75 Lakh+", value: [7500000, 100000000] as [number, number] },
];

export function BudgetStep({ budgetRange, onUpdate }: BudgetStepProps) {
  return (
    <div className="w-full">
      <StepHeader
        number={2}
        title="What's the budget window?"
        subtitle="This helps me filter out cars that don't fit your financial comfort zone."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        {BUDGET_OPTIONS.map((opt, idx) => {
          const isSelected = budgetRange[0] === opt.value[0] && budgetRange[1] === opt.value[1];
          const shortcut = String.fromCharCode(65 + idx); // A, B, C...

          return (
            <button
              key={opt.label}
              onClick={() => onUpdate({ budgetRange: opt.value })}
              className={`
                group relative flex items-center justify-between p-6 text-left transition-all duration-200
                bg-white/5 backdrop-blur-sm border-2 rounded-xl
                ${isSelected ? "border-blue-500 bg-blue-500/10" : "border-white/10 hover:border-white/30"}
              `}
            >
              <div className="flex items-center gap-4">
                <span className={`
                  flex items-center justify-center w-8 h-8 rounded border text-[10px] font-bold uppercase
                  ${isSelected ? "bg-blue-500 text-white border-blue-400" : "bg-white/10 text-gray-500 border-white/20"}
                `}>
                  {shortcut}
                </span>
                <span className="font-semibold text-lg">{opt.label}</span>
              </div>
              {isSelected && <span className="text-blue-500">✓</span>}
            </button>
          );
        })}
      </div>

      <div className="mt-12 flex items-center gap-6 max-w-xl p-6 bg-white/5 rounded-xl border border-white/10">
        <div className="flex-1">
          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1 block">
            Min Price (₹)
          </label>
          <input
            type="number"
            value={budgetRange[0]}
            onChange={(e) => onUpdate({ budgetRange: [parseInt(e.target.value) || 0, budgetRange[1]] })}
            className="w-full bg-transparent text-xl font-medium outline-none"
          />
        </div>
        <div className="w-px h-10 bg-white/10" />
        <div className="flex-1">
          <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1 block">
            Max Price (₹)
          </label>
          <input
            type="number"
            value={budgetRange[1]}
            onChange={(e) => onUpdate({ budgetRange: [budgetRange[0], parseInt(e.target.value) || 0] })}
            className="w-full bg-transparent text-xl font-medium outline-none"
          />
        </div>
      </div>
    </div>
  );
}
