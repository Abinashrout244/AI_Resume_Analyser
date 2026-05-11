"use client";

import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-3 flex flex-row justify-between bg-white/80 backdrop-blur-sm rounded-full max-w-6xl mx-auto shadow-sm sticky top-4 z-50 w-[95%]"
    >
      <div className="p-2 flex items-center">
        <span className="text-xl font-bold uppercase tracking-tight text-black">
          Ai <span className="text-indigo-600">Analyser</span>
        </span>
      </div>
      <div className="flex items-center">
        <button className="text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 rounded-full px-6 py-2 font-medium shadow-md hover:shadow-indigo-200 active:scale-95">
          Upload Resume
        </button>
      </div>
    </motion.div>
  );
};

export default Header;
