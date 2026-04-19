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
import { generateAIRecommendations } from "@/app/actions/recommendations";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { ResultsView } from "@/components/questionnaire/results-view";
import { useRouter } from "next/navigation";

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
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [carDetails, setCarDetails] = useState<any[]>([]);
  const [hasNoResults, setHasNoResults] = useState(false);
  const [hasError, setHasError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("cardekho_questionnaire", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateState = (update: Partial<QuestionnaireState>) => {
    setState((prev) => ({ ...prev, ...update }));
  };

  const fetchRecommendations = async () => {
    setIsFinished(true);
    setHasError(false);
    setHasNoResults(false);
    
    console.log("[Questionnaire] Requesting AI recommendations for phone:", state.phone);
    try {
      const recommendationResult = await generateAIRecommendations(state.phone);
      console.log("[Questionnaire] Recommendation Result:", recommendationResult.success ? "Success" : "Failed");
      
      if (recommendationResult.success) {
        if (recommendationResult.recommendations.length > 0) {
          setRecommendations(recommendationResult.recommendations);
          setCarDetails(recommendationResult.carDetails || []);
          toast.success("AI Recommendations ready!");
        } else {
          setHasNoResults(true);
        }
      } else {
        setHasError(true);
        toast.error("AI Analysis encountered an issue.");
      }
    } catch (error) {
      console.error("Failed recommendation flow:", error);
      setHasError(true);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleNext = async () => {
    console.log("[Questionnaire] handleNext called. Current Step:", state.currentStep);
    // Save to DB on every step if phone is present
    if (state.phone && state.phone.length > 5) {
      setIsSaving(true);
      const result = await saveProgress({ ...state, currentStep: state.currentStep + 1 });
      setIsSaving(false);
      
      if (!result.success) {
        toast.error("Failed to sync progress to cloud, but we've saved it locally.");
      }
    }

    if (state.currentStep === 4) { // Final Step: Priority
      await fetchRecommendations();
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
    if (recommendations.length > 0) {
      return (
        <ResultsView 
          recommendations={recommendations} 
          carDetails={carDetails} 
          onComplete={() => router.push(`/dashboard?phone=${state.phone}`)}
          onReset={() => {
            setIsFinished(false);
            setRecommendations([]);
            setCarDetails([]);
            setHasNoResults(false);
            setState({ ...INITIAL_QUESTIONNAIRE_STATE, name: state.name, phone: state.phone });
          }}
        />
      );
    }

    if (hasNoResults) {
      return (
        <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-8 border border-red-500/20">
              <Sparkles className="w-10 h-10 text-red-400" />
            </div>
            <h1 className="text-3xl font-black mb-4 tracking-tight">No Perfect Matches... Yet.</h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-12">
              We couldn't find cars matching all your strict criteria (Budget, Fuel, and Body Style). 
              Try broadening your budget or body style preferences.
            </p>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  setIsFinished(false);
                  setHasNoResults(false);
                  updateState({ currentStep: 1 }); // Back to budget
                }}
                className="w-full h-14 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
              >
                Adjust Budget Filters
              </button>
              <button 
                onClick={() => {
                  setIsFinished(false);
                  setHasNoResults(false);
                  updateState({ currentStep: 2 }); // Back to Lifestyle
                }}
                className="w-full h-14 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
              >
                Adjust Lifestyle Filters
              </button>
            </div>
          </motion.div>
        </div>
      );
    }

    if (hasError) {
      return (
        <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto mb-8 border border-orange-500/20">
              <Sparkles className="w-10 h-10 text-orange-400" />
            </div>
            <h1 className="text-3xl font-black mb-4 tracking-tight">AI Analysis Paused</h1>
            <p className="text-gray-400 text-sm leading-relaxed mb-12">
              Our AI car consultant encountered an unexpected hurdle while analyzing your profile. 
              Don't worry, your preferences are safe.
            </p>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={fetchRecommendations}
                className="w-full h-14 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <Loader2 className="w-4 h-4 animate-spin hidden group-active:block" />
                Retry AI Analysis
              </button>
              <button 
                onClick={() => {
                  setIsFinished(false);
                  setHasError(false);
                }}
                className="w-full h-14 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
              >
                Review My Selections
              </button>
            </div>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center text-white p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="relative mb-12">
            <Loader2 className="w-20 h-20 text-blue-500 animate-[spin_3s_linear_infinite] mx-auto opacity-20" />
            <Sparkles className="w-10 h-10 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <h1 className="text-3xl font-black mb-4 tracking-tight">Consulting AI Expert...</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Comparing 100+ car models against your unique priorities to find your perfect match.
          </p>
          
          <div className="mt-12 flex flex-col gap-3">
            {[
              "Filtering budget constraints...",
              "Analyzing safety ratings...",
              "Calculating mileage efficiency...",
            ].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.8 }}
                className="flex items-center gap-3 text-sm text-gray-500"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                {text}
              </motion.div>
            ))}
          </div>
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
