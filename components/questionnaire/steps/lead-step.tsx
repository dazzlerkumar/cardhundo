"use client";

import { StepHeader } from "../step-header";

interface LeadStepProps {
  name: string;
  phone: string;
  onUpdate: (data: Partial<{ name: string; phone: string }>) => void;
}

export function LeadStep({ name, phone, onUpdate }: LeadStepProps) {
  return (
    <div className="w-full">
      <StepHeader
        number={1}
        title="Let's start with the basics"
        subtitle="Hi, I'm your AI car consultant. Who am I helping today?"
      />
      
      <div className="space-y-12 max-w-xl">
        <div className="group border-b-2 border-white/20 focus-within:border-blue-500 transition-colors py-4">
          <label className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2 block">
            Your First Name
          </label>
          <input
            autoFocus
            type="text"
            value={name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="Type your name here..."
            className="w-full bg-transparent text-3xl font-medium outline-none placeholder:text-white/10"
          />
        </div>

        <div className="group border-b-2 border-white/20 focus-within:border-blue-500 transition-colors py-4">
          <label className="text-xs uppercase tracking-widest text-blue-500 font-bold mb-2 block">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            placeholder="98765-XXXXX"
            className="w-full bg-transparent text-3xl font-medium outline-none placeholder:text-white/10"
          />
          <p className="mt-2 text-sm text-gray-500 font-medium italic">
            * We use this to save your progress so you can return anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
