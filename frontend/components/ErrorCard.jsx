import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export const ErrorCard = ({ message, onRetry }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -10, transition: { duration: 0.2 } }}
      className="max-w-md mx-auto mt-16 px-4"
    >
      <div className="glass-card p-8 md:p-10 text-center relative overflow-hidden border border-red-200/50 dark:border-red-500/10">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-red-500/5 dark:bg-red-500/10 rounded-full blur-3xl -mt-24 pointer-events-none" />
        
        <div className="relative z-10">
          <motion.div 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
            className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-50 dark:from-red-500/15 dark:to-red-500/5 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-red-200/50 dark:border-red-500/15"
          >
            <AlertTriangle className="w-7 h-7 text-red-500 dark:text-red-400" />
          </motion.div>
          
          <h3 className="font-heading text-xl font-extrabold text-slate-900 dark:text-white mb-2">
            Analysis Failed
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-7 text-sm font-medium leading-relaxed">
            {message}
          </p>
          
          <motion.button
            onClick={onRetry}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-slate-800 to-slate-900 dark:from-white/10 dark:to-white/5 hover:from-slate-700 hover:to-slate-800 dark:hover:from-white/15 dark:hover:to-white/10 text-white border border-slate-700/50 dark:border-white/10 font-bold py-2.5 px-6 rounded-full transition-all duration-300 shadow-lg shadow-slate-900/10 dark:shadow-none text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Try Another URL
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
