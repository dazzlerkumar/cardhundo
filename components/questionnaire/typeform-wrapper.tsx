"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProgressBar } from "./progress-bar";
import { ChevronUp, ChevronDown, CornerDownLeft } from "lucide-react";

interface TypeformWrapperProps {
  children: React.ReactNode[];
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  canNext: boolean;
  isSubmitting?: boolean;
}

export function TypeformWrapper({
  children,
  currentStep,
  totalSteps,
  onNext,
  onBack,
  canNext,
  isSubmitting,
}: TypeformWrapperProps) {
  const [direction, setDirection] = useState(0); // 1 for down, -1 for up

  const handleNext = useCallback(() => {
    if (canNext && currentStep < totalSteps - 1) {
      setDirection(1);
      onNext();
    }
  }, [canNext, currentStep, totalSteps, onNext]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setDirection(-1);
      onBack();
    }
  }, [currentStep, onBack]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        handleNext();
        return;
      }
      
      if (e.key === "Enter" && !e.shiftKey) {
        // Only trigger Enter if the target is not a textarea/button etc.
        const target = e.target as HTMLElement;
        if (target.tagName !== "TEXTAREA" && target.tagName !== "BUTTON") {
          handleNext();
        }
      }

      if (e.key === "ArrowDown") {
        handleNext();
      }

      if (e.key === "ArrowUp") {
        handleBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handleBack]);

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="relative h-screen w-full bg-[#050505] overflow-hidden flex flex-col items-center justify-center text-white">
      <ProgressBar progress={progress} />

      <div className="absolute top-8 left-8 flex items-center gap-2 opacity-50 text-sm font-medium tracking-widest uppercase">
        <span className="text-blue-500 font-bold">CarDekho</span>
        <span className="w-1 h-1 bg-white/20 rounded-full" />
        <span>Discovery Engine</span>
      </div>

      <div className="w-full max-w-4xl px-6 relative h-[60vh] flex items-center">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={{
              enter: (direction: number) => ({
                y: direction > 0 ? 300 : -300,
                opacity: 0,
                scale: 0.95,
              }),
              center: {
                y: 0,
                opacity: 1,
                scale: 1,
              },
              exit: (direction: number) => ({
                y: direction > 0 ? -300 : 300,
                opacity: 0,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              y: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            {children[currentStep]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Persistence/Action Footer */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6">
        <div className="flex bg-white/5 backdrop-blur-md rounded-lg p-1 border border-white/10">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="p-2 hover:bg-white/10 rounded-md disabled:opacity-20 transition-colors"
            title="Previous (Arrow Up)"
          >
            <ChevronUp size={24} />
          </button>
          <div className="w-px h-6 bg-white/10 my-auto" />
          <button
            onClick={handleNext}
            disabled={!canNext || isSubmitting || currentStep === totalSteps - 1}
            className="p-2 hover:bg-white/10 rounded-md disabled:opacity-20 transition-colors"
            title="Next (Arrow Down / Enter)"
          >
            <ChevronDown size={24} className={isSubmitting ? "animate-pulse" : ""} />
          </button>
        </div>

        {canNext && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleNext}
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg flex items-center gap-3 transition-all active:scale-95 group shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Saving..." : (currentStep === totalSteps - 1 ? "Finish" : "OK")}
            {!isSubmitting && <CornerDownLeft size={16} className="opacity-50 group-hover:opacity-100" />}
            <span className="text-[10px] opacity-50 font-normal ml-2 hidden sm:inline">
              {isSubmitting ? "please wait" : "press ENTER"}
            </span>
          </motion.button>
        )}
      </div>

      <div className="fixed bottom-8 right-8 text-xs text-white/30 font-medium">
        Question {currentStep + 1} of {totalSteps}
      </div>
    </div>
  );
}
