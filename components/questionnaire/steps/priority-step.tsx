"use client";

import { StepHeader } from "../step-header";
import { ChoiceCard } from "../choice-card";
import { PRIORITIES } from "@/constants/questionnaire";
import { Priority } from "@/types/questionnaire";

interface PriorityStepProps {
  priorities: Priority[];
  onUpdate: (data: Partial<{ priorities: Priority[] }>) => void;
}

export function PriorityStep({ priorities, onUpdate }: PriorityStepProps) {
  const togglePriority = (p: Priority) => {
    const next = priorities.includes(p)
      ? priorities.filter((item) => item !== p)
      : [...priorities, p].slice(0, 3); // Limit to top 3
    onUpdate({ priorities: next });
  };

  return (
    <div className="w-full">
      <StepHeader
        number={5}
        title="What matters most?"
        subtitle="Pick up to 3 things that you absolutely won't compromise on."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
        {PRIORITIES.map((p, idx) => (
          <ChoiceCard
            key={p.value}
            label={p.label}
            description={p.description}
            shortcut={String.fromCharCode(49 + idx)}
            selected={priorities.includes(p.value as Priority)}
            onClick={() => togglePriority(p.value as Priority)}
          />
        ))}
      </div>

      <div className="mt-8 flex items-center gap-2 text-sm text-gray-500 font-medium">
        <span className={priorities.length === 3 ? "text-blue-500 font-bold" : ""}>
          {priorities.length} / 3 selected
        </span>
        {priorities.length === 3 && (
          <span className="text-blue-500/50">• You&apos;ve reached the limit!</span>
        )}
      </div>
    </div>
  );
}
