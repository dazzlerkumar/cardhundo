"use client";

import React, { useState, useEffect } from "react";
import { TypeformWrapper } from "@/components/questionnaire/typeform-wrapper";
import { LeadStep } from "@/components/questionnaire/steps/lead-step";
import { BudgetStep } from "@/components/questionnaire/steps/budget-step";
import { LifestyleStep } from "@/components/questionnaire/steps/lifestyle-step";
import { PreferenceStep } from "@/components/questionnaire/steps/preference-step";
import { PriorityStep } from "@/components/questionnaire/steps/priority-step";
import { QuestionnaireState, INITIAL_QUESTIONNAIRE_STATE } from "@/types/questionnaire";
import { saveProgress } from "@/app/actions/questionnaire";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function QuestionnairePage() {
  const [state, setState] = useState<QuestionnaireState>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cardekho_questionnaire");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to load local state:", e);
        }
      }
    }
    return INITIAL_QUESTIONNAIRE_STATE;
  });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cardekho_questionnaire", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateState = (update: Partial<QuestionnaireState>) => {
    setState((prev) => ({ ...prev, ...update }));
  };

  const handleNext = async () => {
    // Save to DB on every step if phone is present
    if (state.phone && state.phone.length > 5) {
      setIsSaving(true);
      const result = await saveProgress({ ...state, currentStep: state.currentStep + 1 });
      setIsSaving(false);
      
      if (!result.success) {
        toast.error("Failed to sync progress to cloud, but we've saved it locally.");
      }
    }

    if (state.currentStep === 4) {
      setIsFinished(true);
      // Simulate analysis delay
      setTimeout(() => {
        window.location.href = "/dashboard"; // Navigate to recommendations
      }, 3000);
    } else {
      updateState({ currentStep: state.currentStep + 1 });
    }
  };

  const handleBack = () => {
    if (state.currentStep > 0) {
      updateState({ currentStep: state.currentStep - 1 });
    }
  };

  if (!isLoaded) return null;

  if (isFinished) {
    return (
      <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-8" />
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Analyzing your preferences...</h1>
          <p className="text-gray-400 text-lg">Finding the absolute best cars for your lifestyle.</p>
        </motion.div>
      </div>
    );
  }

  const steps = [
    <LeadStep 
      key="lead" 
      name={state.name} 
      phone={state.phone} 
      onUpdate={updateState} 
    />,
    <BudgetStep 
      key="budget" 
      budgetRange={state.budgetRange} 
      onUpdate={updateState} 
    />,
    <LifestyleStep 
      key="lifestyle" 
      usage={state.usage} 
      bodyStyles={state.bodyStyles} 
      onUpdate={updateState} 
    />,
    <PreferenceStep 
      key="preference" 
      fuelPreferences={state.fuelPreferences} 
      transmission={state.transmission} 
      onUpdate={updateState} 
    />,
    <PriorityStep 
      key="priority" 
      priorities={state.priorities} 
      onUpdate={updateState} 
    />,
  ];

  const canNext = () => {
    const step = state.currentStep;
    if (step === 0) return state.name.length > 1 && state.phone.length > 5;
    if (step === 1) return state.budgetRange[1] > state.budgetRange[0];
    if (step === 2) return state.usage !== undefined;
    if (step === 3) return state.fuelPreferences.length > 0 && state.transmission.length > 0;
    if (step === 4) return state.priorities.length > 0;
    return true;
  };

  return (
    <TypeformWrapper
      currentStep={state.currentStep}
      totalSteps={steps.length}
      onNext={handleNext}
      onBack={handleBack}
      canNext={canNext()}
      isSubmitting={isSaving}
    >
      {steps}
    </TypeformWrapper>
  );
}
