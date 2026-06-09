import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const UrlInput = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onSubmit(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto relative group">
      {/* Animated glow border behind input */}
      <div 
        className="absolute -inset-[2px] rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 -z-10 blur-sm"
        style={{
          background: 'linear-gradient(135deg, #6366f1, #3b82f6, #06b6d4, #8b5cf6)',
        }}
      />
      
      <div className="relative flex items-center">
        <div className="absolute left-5 flex items-center pointer-events-none z-10">
          <Search className={`h-5 w-5 transition-colors duration-300 ${isFocused ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
        </div>
        <input
          type="text"
          required
          disabled={isLoading}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder=""
          className="block w-full pl-14 pr-40 py-[18px] text-slate-900 dark:text-white bg-white/95 dark:bg-slate-900/60 backdrop-blur-2xl border-2 border-slate-200/80 dark:border-white/[0.08] focus:border-indigo-500/50 dark:focus:border-indigo-500/40 rounded-full shadow-lg shadow-slate-200/30 dark:shadow-none hover:shadow-xl dark:hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.15)] placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 dark:focus:ring-indigo-500/10 text-[15px] sm:text-base transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed font-medium tracking-wide"
        />
        <motion.button
          type="submit"
          disabled={isLoading || !url.trim()}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 dark:from-indigo-500 dark:via-blue-500 dark:to-indigo-500 hover:from-indigo-500 hover:via-blue-500 hover:to-indigo-500 shadow-lg shadow-indigo-500/25 dark:shadow-indigo-500/20 text-white font-bold rounded-full px-7 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-2 text-sm tracking-wide"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing
            </span>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Analyze
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
};
