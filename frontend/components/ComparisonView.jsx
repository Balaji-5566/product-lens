import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, ArrowLeft, ArrowRight, Star, 
  CheckCircle2, AlertCircle, BarChart3, Swords
} from 'lucide-react';

export const ComparisonView = ({ p1, p2, comparison, onBack }) => {
  if (!comparison) return null;

  const getWinnerText = (winner) => {
    if (winner === 'p1') return p1.shortTitle || p1.product.title;
    if (winner === 'p2') return p2.shortTitle || p2.product.title;
    return 'It\'s a Tie';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-indigo-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Analysis
        </button>
        <div className="flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          <Swords className="w-4 h-4 text-indigo-500" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">Compare Mode</span>
        </div>
      </div>

      {/* Versus Hero */}
      <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        {/* Product 1 */}
        <div className="glass-card p-6 text-center space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 opacity-50" />
          <div className="w-full h-56 relative flex items-center justify-center mb-6">
            {!p1.product.image_url ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-white/[0.02] rounded-2xl border border-slate-100 dark:border-white/5">
                <div className="p-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-3">
                  <svg className="w-8 h-8 text-indigo-400 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Image Protected</span>
              </div>
            ) : (
              <img src={p1.product.image_url} alt="" className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 drop-shadow-xl" />
            )}
          </div>
          <h3 className="font-heading text-lg font-black text-slate-900 dark:text-white line-clamp-2">{p1.shortTitle}</h3>
          <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
            {p1.product.price !== 'Unavailable' ? (/\d/.test(String(p1.product.price)) ? `₹${p1.product.price}` : p1.product.price) : 'N/A'}
          </div>
        </div>

        {/* VS Divider */}
        <div className="flex flex-col items-center">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-200 dark:via-white/10 to-transparent" />
          <div className="w-12 h-12 rounded-full bg-slate-900 dark:bg-white flex items-center justify-center text-white dark:text-slate-900 font-black text-xl shadow-xl z-10 border-4 border-white dark:border-slate-900">
            VS
          </div>
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-200 dark:via-white/10 to-transparent" />
        </div>

        {/* Product 2 */}
        <div className="glass-card p-6 text-center space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-1 h-full bg-blue-500 opacity-50" />
          <div className="w-full h-56 relative flex items-center justify-center mb-6">
            {!p2.product.image_url ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-white/[0.02] rounded-2xl border border-slate-100 dark:border-white/5">
                <div className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-full mb-3">
                  <svg className="w-8 h-8 text-blue-400 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Image Protected</span>
              </div>
            ) : (
              <img src={p2.product.image_url} alt="" className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-screen transition-transform duration-500 group-hover:scale-110 drop-shadow-xl" />
            )}
          </div>
          <h3 className="font-heading text-lg font-black text-slate-900 dark:text-white line-clamp-2">{p2.shortTitle}</h3>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
            {p2.product.price !== 'Unavailable' ? (/\d/.test(String(p2.product.price)) ? `₹${p2.product.price}` : p2.product.price) : 'N/A'}
          </div>
        </div>
      </div>

      {/* Comparison Points */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            <h2 className="font-heading font-black text-slate-900 dark:text-white">Feature Breakdown</h2>
          </div>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {comparison.comparison_points.map((pt, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="grid md:grid-cols-[200px_1fr_1fr] p-6 items-center gap-4 hover:bg-slate-50/50 dark:hover:bg-white/[0.01] transition-colors"
            >
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">{pt.label}</span>
              
              <div className={`flex items-center justify-between p-3 rounded-2xl border ${pt.winner === 'p1' ? 'bg-indigo-500/5 border-indigo-500/20' : 'border-transparent'}`}>
                <span className={`text-sm font-bold ${pt.winner === 'p1' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  {pt.p1_value}
                </span>
                {pt.winner === 'p1' && <CheckCircle2 className="w-4 h-4 text-indigo-500" />}
              </div>

              <div className={`flex items-center justify-between p-3 rounded-2xl border ${pt.winner === 'p2' ? 'bg-blue-500/5 border-blue-500/20' : 'border-transparent'}`}>
                <span className={`text-sm font-bold ${pt.winner === 'p2' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'}`}>
                  {pt.p2_value}
                </span>
                {pt.winner === 'p2' && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Winner Verdict */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="p-8 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[32px] text-white relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl -mr-32 -mt-32 rounded-full" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-[24px] flex items-center justify-center flex-shrink-0">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-sm font-black uppercase tracking-[0.25em] opacity-80">AI Final Verdict</h2>
            <p className="text-xl md:text-2xl font-heading font-black leading-tight italic">
              "{comparison.winner_verdict}"
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
