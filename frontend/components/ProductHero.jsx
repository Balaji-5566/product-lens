import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink, Share2, Check, ShoppingCart, ArrowLeft,
  Star, Package, Store, Shield, Zap, Activity, Swords
} from 'lucide-react';

// Helper: handles both "InStock" (schema.org) and "In Stock" (plain text)
const isInStock = (availability = "") =>
  availability?.toLowerCase().replace(/\s/g, "").includes("instock");

// Derive a 0-100 trust score from verdict text
const getTrustScore = (verdict = '') => {
  const v = verdict.toLowerCase();
  if (v.includes('excellent') || v.includes('highly recommend')) return 93;
  if (v.includes('good') || v.includes('buy') || v.includes('great')) return 83;
  if (v.includes('decent') || v.includes('okay') || v.includes('consider')) return 65;
  if (v.includes('careful') || v.includes('check') || v.includes('warning') || v.includes('insufficient')) return 47;
  if (v.includes('avoid') || v.includes('bad') || v.includes('poor')) return 22;
  return 62;
};

const TrustScoreRing = ({ score }) => {
  const radius = 40;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? '#10b981' : score >= 45 ? '#f59e0b' : '#ef4444';
  const id = `rg${score}`;
  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        <circle cx="48" cy="48" r={radius} fill="none"
          stroke="currentColor" strokeWidth="7"
          className="text-slate-200 dark:text-white/5" />
        <motion.circle cx="48" cy="48" r={radius} fill="none"
          stroke={`url(#${id})`} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 300 }}
          className="text-lg font-extrabold text-slate-900 dark:text-white font-heading leading-none"
        >{score}</motion.span>
        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">Score</span>
      </div>
    </div>
  );
};

export const ProductHero = ({ product, verdict, onReset, shortTitle, highlights = [], onCompare }) => {
  const [copied, setCopied] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const isSearch = product.url === 'search';
  const score = getTrustScore(verdict);
  const scoreColor = score >= 70
    ? 'text-emerald-600 dark:text-emerald-400'
    : score >= 45 ? 'text-amber-600 dark:text-amber-400'
      : 'text-red-600 dark:text-red-400';
  const scoreLabel = score >= 70 ? 'Highly Trusted' : score >= 45 ? 'Proceed Carefully' : 'High Risk';

  const handleShare = () => {
    const text = `ProductLens: ${product.title}\nVerdict: ${verdict}\nPrice: ${product.price}\n${!isSearch ? product.url : ''}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const badges = [
    isInStock(product.availability) && { label: '✓ In Stock', col: 'emerald' },
    product.rating && product.rating !== 'Unavailable' && { label: `⭐ ${product.rating} Rating`, col: 'amber' },
    !isSearch && { label: '⚡ Live Analysis', col: 'indigo' },
  ].filter(Boolean);

  const badgeClasses = {
    emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-500/15',
    amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-500/15',
    indigo: 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200/60 dark:border-indigo-500/15',
    violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200/60 dark:border-violet-500/15',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-6"
    >
      {/* Back button */}
      <motion.button
        onClick={onReset}
        whileHover={{ x: -3 }}
        className="inline-flex items-center text-sm font-bold text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 mb-5 transition-colors duration-300"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Analyze Another Product
      </motion.button>

      {/* Hero Card */}
      <div className="glass-card hero-card overflow-hidden">
        {/* Floating bg glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[20px]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/[0.05] dark:bg-indigo-500/[0.07] rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/[0.04] dark:bg-cyan-500/[0.06] rounded-full blur-3xl -ml-16 -mb-16" />
        </div>

        <div className="grid lg:grid-cols-[400px_1fr] relative z-10">
          {/* LEFT — Image panel */}
          <div
            className="relative flex items-center justify-center bg-gradient-to-br from-slate-50 to-white dark:from-white/[0.02] dark:to-transparent border-b lg:border-b-0 lg:border-r border-slate-100/80 dark:border-white/[0.04] p-10 min-h-[320px] cursor-zoom-in overflow-hidden"
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.04)_0%,transparent_70%)]" />
            {product.image_url ? (
              <motion.img
                src={product.image_url}
                alt={product.title}
                className="object-contain w-full max-h-[320px] mix-blend-multiply dark:mix-blend-screen drop-shadow-2xl relative z-10"
                animate={{ scale: zoomed ? 1.1 : 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600'; }}
              />
            ) : (
              <div className="flex flex-col items-center justify-center relative z-10 p-12 rounded-3xl bg-white/50 dark:bg-white/[0.02] border border-slate-200/50 dark:border-white/5 backdrop-blur-xl shadow-inner">
                <div className="p-5 bg-indigo-500/10 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Package className="w-10 h-10 text-indigo-400 opacity-60" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-center">Visualizing Analysis...</p>
                <div className="mt-4 flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce" />
                </div>
              </div>
            )}

            {/* Trust Score — overlaid top-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 280 }}
              className="absolute top-4 right-4 z-20"
            >
              <div className="glass-card !rounded-2xl p-3 flex flex-col items-center gap-1 !hover:transform-none">
                <TrustScoreRing score={score} />
                <span className={`text-[10px] font-bold uppercase tracking-wider ${scoreColor}`}>
                  {scoreLabel}
                </span>
              </div>
            </motion.div>

            {/* AI badge — bottom-left */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-4 left-4 z-20"
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full shadow-lg shadow-indigo-500/30">
                <Zap className="w-3 h-3 text-white" />
                <span className="text-xs font-bold text-white">AI Analyzed</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Product info */}
          <div className="p-8 md:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Brand & Social Proof Row */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                {product.seller && product.seller !== 'Unavailable' && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 dark:border-indigo-500/30 rounded-xl"
                  >
                    <Store className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
                      {product.seller}
                    </span>
                  </motion.div>
                )}

                {product.review_count && product.review_count !== 'Unavailable' && parseInt(String(product.review_count).replace(/\D/g, '') || '0') > 100 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/20 dark:border-emerald-500/30 rounded-xl"
                  >
                    <Activity className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">
                      Trending Now
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Title & Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h1 className="font-heading text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
                    {shortTitle}
                  </h1>
                </div>

                {/* Highlights Bar */}
                {highlights && highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {highlights.map((h, i) => (
                      <span key={i} className="px-3 py-1 bg-white/40 dark:bg-white/[0.04] backdrop-blur-md border border-slate-200/50 dark:border-white/10 rounded-full text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                        {h}
                      </span>
                    ))}
                  </div>
                )}

                <div className="h-px w-full bg-gradient-to-r from-slate-200 dark:from-white/10 via-transparent to-transparent" />
              </motion.div>

              {/* Rating & Insights Badge Row */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-4"
              >
                {product.rating && product.rating !== 'Unavailable' && (
                  <div className="flex items-center gap-3 px-4 py-2 bg-white/40 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/50 dark:border-white/10 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="font-black text-slate-900 dark:text-white text-base leading-none pt-0.5">{product.rating}</span>
                    </div>
                    <div className="w-px h-4 bg-slate-200 dark:bg-white/10" />
                    <span className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                      {product.review_count !== 'Unavailable' ? `${product.review_count} Verified Reviews` : 'Ratings'}
                    </span>
                  </div>
                )}

                {product.availability && (
                  <div className={`px-4 py-2 backdrop-blur-md border rounded-2xl flex items-center gap-2 shadow-sm ${isInStock(product.availability)
                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-amber-500/5 border-amber-500/20 text-amber-600 dark:text-amber-400'
                    }`}>
                    <div className={`w-2 h-2 rounded-full animate-pulse ${isInStock(product.availability) ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    <span className="text-xs font-black uppercase tracking-wider">
                      {isInStock(product.availability) ? 'Ready to Ship' : 'Stock Alert'}
                    </span>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                className="relative inline-block"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500 absolute -top-4 left-0">Current Value</span>
                  <span className="font-heading text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-700 dark:from-indigo-400 dark:via-blue-400 dark:to-indigo-500 tracking-tighter leading-none drop-shadow-sm">
                    {product.price !== 'Unavailable' 
                      ? (/\d/.test(product.price) ? `₹${product.price}` : product.price) 
                      : 'N/A'}
                  </span>
                  {product.price !== 'Unavailable' && /\d/.test(product.price) && (
                    (product.currency && product.currency !== 'Unavailable' && product.currency !== 'INR') ? (
                      <span className="text-xl font-black text-slate-400 dark:text-slate-600 tracking-tighter">{product.currency}</span>
                    ) : (
                      <span className="text-xl font-black text-slate-400 dark:text-slate-600 tracking-tighter">INR</span>
                    )
                  )}
                </div>
                {/* Subtle glow underneath */}
                <div className="absolute -bottom-2 left-0 right-0 h-4 bg-indigo-500/10 blur-xl -z-10 rounded-full" />
              </motion.div>

              {/* AI Quick Insight Box */}
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="group p-5 bg-gradient-to-br from-indigo-500/[0.03] to-violet-500/[0.03] dark:from-indigo-500/[0.08] dark:to-violet-500/[0.08] border border-indigo-500/10 dark:border-indigo-500/20 rounded-[24px] relative overflow-hidden transition-all duration-500 hover:border-indigo-500/30"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl -mr-16 -mt-16 group-hover:bg-indigo-500/10 transition-colors duration-500" />
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">Smart Recommendation</span>
                      <div className="h-1 w-1 rounded-full bg-indigo-400/50" />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Live AI</span>
                    </div>
                    <p className="text-sm font-bold text-slate-700 dark:text-indigo-100 leading-relaxed italic">
                      "{verdict}"
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              {!isSearch && (
                <motion.a
                  href={product.url} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" /> Buy Now
                </motion.a>
              )}
              
              <motion.button
                onClick={onCompare}
                whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center px-5 py-3 bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-2xl font-bold text-sm hover:bg-indigo-500/20 transition-all duration-300"
              >
                <Swords className="w-4 h-4 mr-2" /> Compare
              </motion.button>

              {!isSearch && (
                <motion.a
                  href={product.url} target="_blank" rel="noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center px-5 py-3 bg-white/80 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/[0.08] rounded-2xl font-bold text-sm hover:border-indigo-300/60 dark:hover:border-indigo-500/25 transition-all duration-300 backdrop-blur-sm"
                >
                  <ExternalLink className="w-4 h-4 mr-2" /> View Original
                </motion.a>
              )}
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center px-5 py-3 bg-white/80 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/[0.08] rounded-2xl font-bold text-sm hover:border-indigo-300/60 dark:hover:border-indigo-500/25 transition-all duration-300 backdrop-blur-sm"
              >
                {copied ? <Check className="w-4 h-4 mr-2 text-emerald-500" /> : <Share2 className="w-4 h-4 mr-2" />}
                {copied ? 'Copied!' : 'Share'}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
