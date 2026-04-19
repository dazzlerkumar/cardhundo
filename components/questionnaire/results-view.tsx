"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ChevronRight, Star, Shield, Gauge, MapPin } from "lucide-react";

interface Car {
  id: number;
  model: string;
  brand: string;
  price: number;
  fuelType: string;
  transmission: string;
  bodyStyle: string;
  mileage?: string | null;
  specs?: any;
}

interface Recommendation {
  carId: number;
  reasoning: string;
  rank: number;
}

interface ResultsViewProps {
  recommendations: Recommendation[];
  carDetails: Car[];
  onComplete: () => void;
  onReset: () => void;
}

export function ResultsView({ recommendations, carDetails, onComplete, onReset }: ResultsViewProps) {
  // Sort details by rank
  const sortedCars = [...recommendations]
    .sort((a, b) => a.rank - b.rank)
    .map((rec) => {
      const car = carDetails.find((c) => c.id === rec.carId);
      return { ...car, reasoning: rec.reasoning, rank: rec.rank };
    })
    .filter((c) => c.id !== undefined);

  return (
    <div className="min-h-screen w-full bg-[#050505] text-white py-20 px-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
            <Sparkles size={14} />
            AI Analysis Complete
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            The Perfect Matches <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              For Your Lifestyle
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Based on your priorities, driving habits, and budget, we've identified these top 5 models as your best options.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold shadow-lg z-10">
                #{car.rank}
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">{car.brand}</h3>
                    <h2 className="text-2xl font-bold">{car.model}</h2>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black">₹{car?.price ? (car?.price / 100000).toFixed(2) : "N/A"}L</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-tighter">Ex-showroom</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider">{car.fuelType}</span>
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider">{car.transmission}</span>
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider">{car.bodyStyle}</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 italic text-sm text-blue-100/80 relative">
                  <Sparkles size={16} className="absolute -top-2 -right-2 text-blue-400" />
                  "{car.reasoning}"
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Shield size={14} className="text-green-500" />
                    <span>NCAP: {car.specs?.ncapRating || "N/A"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Gauge size={14} className="text-blue-500" />
                    <span>Mileage: {car.mileage || "N/A"}</span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-auto group/btn border border-white/10 hover:bg-blue-600 hover:border-blue-600 transition-all rounded-xl py-3 flex items-center justify-center font-medium">
                View Details
                <ChevronRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 flex flex-col items-center gap-6"
        >
          <p className="text-gray-500 text-sm">Preferences saved to your profile</p>
          <div className="flex flex-col md:flex-row gap-4 w-full max-w-md">
            <button
              onClick={onReset}
              className="h-16 flex-1 px-8 bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold text-lg rounded-2xl transition-all active:scale-95"
            >
              Start Again
            </button>
            <button
              onClick={onComplete}
              className="h-16 flex-1 px-8 bg-white text-black hover:bg-gray-200 font-bold text-lg rounded-2xl shadow-2xl shadow-white/10 flex items-center justify-center transition-all active:scale-95"
            >
              Go to Dashboard
              <ChevronRight size={20} className="ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
