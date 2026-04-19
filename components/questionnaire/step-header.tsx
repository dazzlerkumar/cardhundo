"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StepHeaderProps {
  number: number;
  title: string;
  subtitle?: string;
  className?: string;
}

export function StepHeader({ number, title, subtitle, className }: StepHeaderProps) {
  return (
    <div className={cn("mb-12", className)}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 text-blue-500 mb-6"
      >
        <span className="text-xl font-medium">{number}</span>
        <div className="w-12 h-px bg-blue-500/50" />
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight"
      >
        {title}
      </motion.h1>
      
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-400 max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
