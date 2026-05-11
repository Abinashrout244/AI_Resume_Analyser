"use client";

import { Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="flex flex-col items-center text-center px-4 max-w-4xl mx-auto py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold"
      >
        <Sparkles size={16} />
        <span>AI Powered Resume Insights</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold leading-tight text-gray-900 tracking-tight"
      >
        Track Your Applications
        <br />
        <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
          & Resume Ratings
        </span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl"
      >
        Review your submissions and receive AI-powered resume feedback with
        real-time ATS scoring to boost your interview chances.
      </motion.p>

      {/* Search */}
<motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.3 }}
  className="mt-10 relative w-full max-w-2xl group"
>
  {/* The "Aura" - Animated gradient glow that reacts to hover */}
  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 rounded-[22px] blur-lg opacity-15 group-hover:opacity-30 group-focus-within:opacity-40 transition duration-500"></div>
  
  <div className="relative flex items-center bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-[0_20px_50px_rgba(0,0,0,0.06)] rounded-3xl p-1.5 transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-500/20">
    
    {/* Icon Section */}
    <div className="pl-4 pr-2 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
      <Search size={20} strokeWidth={2.5} />
    </div>

    {/* Input Field */}
    <input
      type="text"
      placeholder="Search by job title, company, or skills..."
      className="w-full bg-transparent border-none py-4 px-2 outline-none text-slate-700 text-lg placeholder:text-slate-400 font-medium"
    />

    {/* Integrated Action Button */}
    <button className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-indigo-600 transition-all active:scale-95 shadow-lg shadow-indigo-100">
      <span>Analyze</span>
      <Sparkles size={16} className="text-indigo-300" />
    </button>
  </div>

  {/* Subtle bottom indicator */}
  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Press Enter to Search</span>
  </div>
</motion.div>
    </div>
  );
};

export default Hero;
