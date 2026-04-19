"use client";

import { StepHeader } from "../step-header";
import { ChoiceCard } from "../choice-card";
import { BODY_STYLES, USAGE_PATTERNS } from "@/constants/questionnaire";
import { BodyStyle, Usage } from "@/types/questionnaire";

interface LifestyleStepProps {
  usage: Usage;
  bodyStyles: BodyStyle[];
  onUpdate: (data: Partial<{ usage: Usage; bodyStyles: BodyStyle[] }>) => void;
}

export function LifestyleStep({ usage, bodyStyles, onUpdate }: LifestyleStepProps) {
  const toggleBodyStyle = (style: BodyStyle) => {
    const next = bodyStyles.includes(style)
      ? bodyStyles.filter((s) => s !== style)
      : [...bodyStyles, style];
    onUpdate({ bodyStyles: next });
  };

  return (
    <div className="w-full">
      <StepHeader
        number={3}
        title="Tell us about your lifestyle"
        subtitle="Where will you be driving mostly, and what shape do you prefer?"
      />
      
      <div className="space-y-12">
        <div>
          <label className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-6 block">
            Primary Usage
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {USAGE_PATTERNS.map((pattern, idx) => (
              <ChoiceCard
                key={pattern.value}
                label={pattern.label}
                description={pattern.description}
                shortcut={String.fromCharCode(49 + idx)} // 1, 2, 3
                selected={usage === pattern.value}
                onClick={() => onUpdate({ usage: pattern.value as Usage })}
              />
            ))}
          </div>
        </div>

        <div>
           <div className="flex items-center justify-between mb-6">
            <label className="text-xs uppercase tracking-widest text-blue-500 font-bold block">
              Body Style Preference
            </label>
            <span className="text-[10px] text-gray-500 font-medium">SELECT ONE OR MORE</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {BODY_STYLES.map((style, idx) => (
              <ChoiceCard
                key={style.value}
                label={style.label}
                icon={style.icon}
                shortcut={String.fromCharCode(65 + idx)} // A, B, C
                selected={bodyStyles.includes(style.value as BodyStyle)}
                onClick={() => toggleBodyStyle(style.value as BodyStyle)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
