"use client";

import { StepHeader } from "../step-header";
import { ChoiceCard } from "../choice-card";
import { FUEL_TYPES, TRANSMISSIONS } from "@/constants/questionnaire";
import { FuelType, Transmission } from "@/types/questionnaire";

interface PreferenceStepProps {
  fuelPreferences: FuelType[];
  transmission: Transmission[];
  onUpdate: (data: Partial<{ fuelPreferences: FuelType[]; transmission: Transmission[] }>) => void;
}

export function PreferenceStep({ fuelPreferences, transmission, onUpdate }: PreferenceStepProps) {
  const toggleFuel = (fuel: FuelType) => {
    const next = fuelPreferences.includes(fuel)
      ? fuelPreferences.filter((f) => f !== fuel)
      : [...fuelPreferences, fuel];
    onUpdate({ fuelPreferences: next });
  };

  const toggleTransmission = (trans: Transmission) => {
    const next = transmission.includes(trans)
      ? transmission.filter((t) => t !== trans)
      : [...transmission, trans];
    onUpdate({ transmission: next });
  };

  return (
    <div className="w-full">
      <StepHeader
        number={4}
        title="Fuel & Driving Style"
        subtitle="Electric, Petrol, or Hybrid? And do you want the car to shift for you?"
      />
      
      <div className="space-y-12">
        <div>
          <label className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-6 block">
            Fuel Preferences
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {FUEL_TYPES.map((fuel, idx) => (
              <ChoiceCard
                key={fuel.value}
                label={fuel.label}
                icon={fuel.icon}
                shortcut={String.fromCharCode(49 + idx)} // 1, 2, 3...
                selected={fuelPreferences.includes(fuel.value as FuelType)}
                onClick={() => toggleFuel(fuel.value as FuelType)}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-6 block">
            Transmission
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl">
            {TRANSMISSIONS.map((trans, idx) => (
              <ChoiceCard
                key={trans.value}
                label={trans.label}
                icon={trans.icon}
                shortcut={String.fromCharCode(65 + idx)} // A, B
                selected={transmission.includes(trans.value as Transmission)}
                onClick={() => toggleTransmission(trans.value as Transmission)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
