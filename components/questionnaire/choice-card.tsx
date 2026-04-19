"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChoiceCardProps {
  label: string;
  description?: string;
  icon?: string;
  shortcut: string;
  selected?: boolean;
  onClick: () => void;
  className?: string;
}

export function ChoiceCard({
  label,
  description,
  icon,
  shortcut,
  selected,
  onClick,
  className,
}: ChoiceCardProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "relative group flex items-start gap-4 p-5 text-left transition-all duration-200",
        "bg-white/5 backdrop-blur-sm border-2 rounded-xl",
        selected
          ? "border-blue-500 bg-blue-500/10"
          : "border-white/10 hover:border-white/30",
        className
      )}
    >
      {icon && (
        <span className="text-2xl mt-1 shrink-0 bg-white/5 w-12 h-12 flex items-center justify-center rounded-lg group-hover:bg-white/10 transition-colors">
          {icon}
        </span>
      )}
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-lg text-white truncate">{label}</h3>
          <span className={cn(
            "text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase shrink-0 transition-colors",
            selected 
              ? "bg-blue-500 text-white border-blue-400" 
              : "bg-white/10 text-gray-400 border-white/20 group-hover:border-white/40 group-hover:text-white"
          )}>
            {shortcut}
          </span>
        </div>
        {description && (
          <p className="mt-1 text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
            {description}
          </p>
        )}
      </div>

      {selected && (
        <motion.div
          layoutId="selection-indicator"
          className="absolute -right-2 -top-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs text-white"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          ✓
        </motion.div>
      )}
    </motion.button>
  );
}
