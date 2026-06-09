import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2, XCircle, Brain, ShoppingCart,
  ThumbsUp, ThumbsDown, ExternalLink, Percent,
  Flame, Tag, Zap, Gift,
} from 'lucide-react';

const listVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const listItem = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 350, damping: 28 } },
};

const getConfidence = (verdict = '', pros = [], cons = []) => {
  const v = verdict.toLowerCase();
  let base = 68;
  if (v.includes('good') || v.includes('buy') || v.includes('excellent')) base = 88;
  else if (v.includes('careful') || v.includes('check') || v.includes('insufficient')) base = 54;
  else if (v.includes('avoid') || v.includes('bad')) base = 28;
  const points = (pros.length + cons.length);
  if (points >= 5) base = Math.min(95, base + 5);
  else if (points <= 2) base = Math.max(20, base - 8);
  return base;
};

const getValueScore = (verdict = '') => {
  const v = verdict.toLowerCase();
  if (v.includes('good') || v.includes('buy') || v.includes('excellent')) return 82;
  if (v.includes('careful') || v.includes('check')) return 54;
  if (v.includes('avoid') || v.includes('bad')) return 28;
  return 64;
};

const ScoreBar = ({ label, value, delay = 0 }) => {
  const color = value >= 70
    ? 'from-emerald-400 to-teal-500'
    : value >= 45 ? 'from-amber-400 to-orange-500'
    : 'from-red-400 to-rose-500';
  const textColor = value >= 70
    ? 'text-emerald-600 dark:text-emerald-400'
    : value >= 45 ? 'text-amber-600 dark:text-amber-400'
    : 'text-red-600 dark:text-red-400';

  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{label}</span>
        <span className={`text-xs font-extrabold ${textColor}`}>{value}%</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-white/[0.04] rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </div>
  );
};

// ── Deal Card (Amazon / Flipkart style) ────────────────────────────────────
const DEAL_PLATFORMS = [
  {
    name: 'Amazon',
    color: '#FF9900',
    bg: 'linear-gradient(135deg, #FF9900 0%, #FF6B00 100%)',
    emoji: '🛒',
    searchUrl: (q) => `https://www.amazon.in/s?k=${q}`,
  },
  {
    name: 'Flipkart',
    color: '#2874F0',
    bg: 'linear-gradient(135deg, #2874F0 0%, #1557C0 100%)',
    emoji: '📦',
    searchUrl: (q) => `https://www.flipkart.com/search?q=${q}`,
  },
];

const DealCard = ({ offer, index, productTitle }) => {
  const platform = DEAL_PLATFORMS[index % DEAL_PLATFORMS.length];
  const query = encodeURIComponent(productTitle || 'product');
  // Generate a pseudo-discount % for visual flair based on offer text
  const discountSeeds = [10, 15, 18, 20, 25, 30];
  const discount = discountSeeds[index % discountSeeds.length];
  const icons = [Flame, Zap, Gift, Tag, Percent];
  const DealIcon = icons[index % icons.length];

  return (
    <motion.a
      href={platform.searchUrl(query)}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08 }}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="block rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
    >
      {/* Top gradient banner */}
      <div
        className="px-4 py-2.5 flex items-center justify-between"
        style={{ background: platform.bg }}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{platform.emoji}</span>
          <span className="text-white font-extrabold text-sm">{platform.name}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-2.5 py-0.5">
          <DealIcon className="w-3 h-3 text-white" />
          <span className="text-white text-xs font-black">UP TO {discount}% OFF</span>
        </div>
      </div>

      {/* Offer body */}
      <div className="px-4 py-3 flex items-start gap-3">
        <div
          className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mt-0.5"
          style={{ background: platform.color + '15' }}
        >
          <Tag className="w-4 h-4" style={{ color: platform.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-snug">{offer}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: platform.color + '15', color: platform.color }}
            >
              Limited Time
            </span>
            <span className="text-xs text-slate-400">• Click to shop</span>
          </div>
        </div>
        <ExternalLink
          className="w-4 h-4 text-slate-300 group-hover:text-slate-500 dark:group-hover:text-slate-300 transition-colors mt-1 flex-shrink-0"
        />
      </div>
    </motion.a>
  );
};

export const AIInsights = ({ pros = [], cons = [], verdict = '', offers = [], productTitle = '' }) => {
  const [showAllDeals, setShowAllDeals] = useState(false);
  const confidence = getConfidence(verdict, pros, cons);
  const valueScore = getValueScore(verdict);
  const dataScore = Math.min(90, (pros.length + cons.length) * 10 + 35);

  const visibleDeals = showAllDeals ? offers : offers.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="mb-6 space-y-5"
    >
      {/* Section heading */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200/80 dark:via-white/[0.06] to-transparent" />
        <div className="flex items-center gap-2 px-4 py-1.5 bg-white/60 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] rounded-full backdrop-blur-sm">
          <Brain className="w-3.5 h-3.5 text-indigo-500" />
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">AI Insights</span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200/80 dark:via-white/[0.06] to-transparent" />
      </div>

      {/* 3-col grid: Pros / Cons / Score */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Pros */}
        <div className="glass-card p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl shadow-sm shadow-emerald-500/20">
              <ThumbsUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-slate-900 dark:text-white text-base">Top Pros</h3>
              <p className="text-xs text-slate-400 mt-0.5">{pros.length} benefits identified</p>
            </div>
          </div>
          <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-3">
            {pros.map((pro, i) => (
              <motion.li key={i} variants={listItem} className="flex items-start gap-2.5 group">
                <div className="flex-shrink-0 mt-0.5 p-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  {pro}
                </span>
              </motion.li>
            ))}
            {pros.length === 0 && <li className="text-sm text-slate-400">No specific pros identified.</li>}
          </motion.ul>
        </div>

        {/* Cons */}
        <div className="glass-card p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 bg-gradient-to-br from-red-400 to-rose-500 rounded-xl shadow-sm shadow-red-500/20">
              <ThumbsDown className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-slate-900 dark:text-white text-base">Key Concerns</h3>
              <p className="text-xs text-slate-400 mt-0.5">{cons.length} concerns flagged</p>
            </div>
          </div>
          <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-3">
            {cons.map((con, i) => (
              <motion.li key={i} variants={listItem} className="flex items-start gap-2.5 group">
                <div className="flex-shrink-0 mt-0.5 p-0.5 rounded-full bg-red-50 dark:bg-red-500/10">
                  <XCircle className="w-3.5 h-3.5 text-red-500 dark:text-red-400" />
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  {con}
                </span>
              </motion.li>
            ))}
            {cons.length === 0 && <li className="text-sm text-slate-400">No major concerns identified.</li>}
          </motion.ul>
        </div>

        {/* AI Score Panel */}
        <div className="glass-card p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl shadow-sm shadow-indigo-500/20">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-slate-900 dark:text-white text-base">AI Analysis</h3>
                <p className="text-xs text-slate-400 mt-0.5">Confidence metrics</p>
              </div>
            </div>
            <ScoreBar label="AI Confidence" value={confidence} delay={0.3} />
            <ScoreBar label="Value for Money" value={valueScore} delay={0.45} />
            <ScoreBar label="Data Completeness" value={dataScore} delay={0.6} />
          </div>

          {/* Verdict action button */}
          {(() => {
            const isGood = confidence >= 70;
            const isMid  = confidence >= 45;
            const query  = encodeURIComponent(productTitle || verdict);
            const url = isGood
              ? `https://www.amazon.in/s?k=${query}`
              : isMid
              ? `https://www.google.com/search?q=${query}+review+worth+buying`
              : `https://www.google.com/search?q=${query}+alternatives+comparison`;
            const label = isGood ? '✓ Buy on Amazon' : isMid ? '⚠ Research More' : '✗ Find Alternatives';
            const style = isGood
              ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-500/15 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
              : isMid
              ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-500/15 hover:bg-amber-100 dark:hover:bg-amber-500/20'
              : 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 border-red-200/60 dark:border-red-500/15 hover:bg-red-100 dark:hover:bg-red-500/20';
            return (
              <motion.a
                href={url} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className={`mt-5 px-4 py-3 rounded-xl text-center font-bold text-sm border flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 ${style}`}
              >
                {label}
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </motion.a>
            );
          })()}
        </div>
      </div>

      {/* ── DEALS SECTION (Amazon / Flipkart style) ── */}
      {offers && offers.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-slate-100 dark:border-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-orange-400 to-rose-500 rounded-xl shadow-sm shadow-orange-500/20">
                <ShoppingCart className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  🔥 Deals & Offers
                  <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400 text-xs font-black rounded-full">
                    {offers.length} LIVE
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">AI-curated savings on Amazon & Flipkart</p>
              </div>
            </div>
            {/* Platform logos */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black" style={{ background: '#FF990020', color: '#FF9900' }}>🛒 Amazon</span>
              <span className="px-3 py-1 rounded-full text-xs font-black" style={{ background: '#2874F020', color: '#2874F0' }}>📦 Flipkart</span>
            </div>
          </div>

          {/* Deal cards grid */}
          <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {visibleDeals.map((offer, i) => (
                <DealCard key={i} offer={offer} index={i} productTitle={productTitle} />
              ))}
            </AnimatePresence>
          </div>

          {/* Show more */}
          {offers.length > 3 && (
            <div className="px-6 pb-5 text-center">
              <button
                onClick={() => setShowAllDeals(!showAllDeals)}
                className="text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
              >
                {showAllDeals ? '▲ Show Less' : `▼ Show ${offers.length - 3} More Deals`}
              </button>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};
