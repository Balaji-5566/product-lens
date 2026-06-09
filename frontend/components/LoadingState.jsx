import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, CircleDashed, Loader2, Sparkles, Shield } from 'lucide-react';

const STEPS = [
  { id: 1, text: "Connecting to store API..." },
  { id: 2, text: "Extracting product details & pricing..." },
  { id: 3, text: "Analyzing reviews & seller credibility..." },
  { id: 4, text: "Generating AI-powered verdict..." },
  { id: 5, text: "Finalizing comprehensive report..." }
];

export const LoadingState = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let tick = 0;
    const intervalTime = 50; 
    const timeConstant = 2500;

    const timer = setInterval(() => {
      tick += intervalTime;
      const currentProgress = 99 * (1 - Math.exp(-tick / timeConstant));
      setProgress(currentProgress);
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const currentStep = Math.min(Math.floor((progress / 99) * STEPS.length), STEPS.length - 1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, filter: 'blur(5px)', transition: { duration: 0.3 } }}
      className="flex flex-col items-center justify-center py-12 px-6 max-w-2xl mx-auto w-full"
    >
      <div className="w-full glass-card p-8 md:p-10 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl shadow-lg shadow-indigo-500/20 animate-pulse-glow">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                Running Trust Analysis
              </h3>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm leading-relaxed max-w-sm font-medium">
                Our AI is examining the product to give you a reliable, unbiased verdict.
              </p>
            </div>
            <div className="font-heading text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-400 dark:to-blue-400 tabular-nums">
              {Math.round(progress)}%
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-slate-100 dark:bg-white/[0.04] rounded-full mb-10 overflow-hidden relative border border-slate-200/50 dark:border-white/[0.04]">
            <motion.div 
              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
            <div className="absolute top-0 left-0 bottom-0 right-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:0.8rem_0.8rem] animate-shimmer opacity-50" />
          </div>

          {/* Steps List */}
          <div className="space-y-2.5">
            <AnimatePresence>
              {STEPS.map((step, index) => {
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                
                return (
                  <motion.div 
                    key={step.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ 
                      opacity: isCompleted || isCurrent ? 1 : 0.35,
                      x: 0,
                      scale: isCurrent ? 1.01 : 1
                    }}
                    className={`flex items-center p-3.5 rounded-xl transition-all duration-300 ${
                      isCurrent 
                        ? 'bg-indigo-50/80 dark:bg-indigo-500/[0.08] border border-indigo-200/80 dark:border-indigo-500/15' 
                        : 'border border-transparent'
                    }`}
                  >
                    <div className="mr-4 flex-shrink-0 relative flex items-center justify-center">
                      {isCompleted ? (
                        <motion.div
                           initial={{ scale: 0 }}
                           animate={{ scale: 1 }}
                           className="text-emerald-500 dark:text-emerald-400"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </motion.div>
                      ) : isCurrent ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                          className="text-indigo-500 dark:text-indigo-400 drop-shadow-[0_0_6px_rgba(99,102,241,0.5)]"
                        >
                          <Loader2 className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        <CircleDashed className="w-5 h-5 text-slate-300 dark:text-slate-700" />
                      )}
                    </div>
                    <span className={`text-sm ${
                      isCompleted ? 'text-slate-700 dark:text-slate-300 font-medium' :
                      isCurrent ? 'text-indigo-700 dark:text-indigo-300 font-semibold' :
                      'text-slate-400 dark:text-slate-600'
                    }`}>
                      {step.text}
                    </span>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
