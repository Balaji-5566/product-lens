import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Zap } from 'lucide-react';

// ── Hardcoded trending deal pool (realistic, rotating) ───────────────────────
const TRENDING_DEALS = [
  { title: 'Samsung Galaxy S24', discount: 18, price: '₹74,999', orig: '₹89,999', platform: 'amazon', label: '🔥 Trending' },
  { title: 'boAt Airdopes 141', discount: 55, price: '₹999', orig: '₹2,190', platform: 'flipkart', label: '⚡ Flash Sale' },
  { title: 'Apple iPad 10th Gen', discount: 12, price: '₹34,900', orig: '₹39,900', platform: 'amazon', label: '🏷 Deal' },
  { title: 'Noise ColorFit Pro 5', discount: 40, price: '₹2,499', orig: '₹4,199', platform: 'flipkart', label: '💥 Big Save' },
  { title: 'OnePlus Nord CE4', discount: 20, price: '₹23,999', orig: '₹29,999', platform: 'amazon', label: '🔥 Hot' },
  { title: 'Philips Air Fryer', discount: 35, price: '₹4,499', orig: '₹6,999', platform: 'flipkart', label: '⭐ Popular' },
  { title: 'Sony WH-1000XM5', discount: 25, price: '₹24,990', orig: '₹33,990', platform: 'amazon', label: '🎧 Top Pick' },
  { title: 'Xiaomi Smart TV 43"', discount: 30, price: '₹24,999', orig: '₹34,999', platform: 'flipkart', label: '📺 Limited' },
  { title: 'Lenovo IdeaPad Slim 5', discount: 22, price: '₹54,990', orig: '₹69,990', platform: 'amazon', label: '💻 Deal' },
  { title: 'JBL Flip 6 Speaker', discount: 28, price: '₹9,999', orig: '₹13,999', platform: 'flipkart', label: '🔊 Sale' },
  { title: 'Realme Narzo 70 Pro', discount: 15, price: '₹21,999', orig: '₹25,999', platform: 'amazon', label: '📱 New' },
  { title: 'Prestige Smart Plus OTG', discount: 45, price: '₹2,199', orig: '₹3,999', platform: 'flipkart', label: '🍳 Kitchen' },
  { title: 'HP LaserJet Pro', discount: 17, price: '₹12,499', orig: '₹14,999', platform: 'amazon', label: '🖨 Office' },
  { title: 'Dyson V8 Vacuum', discount: 20, price: '₹31,900', orig: '₹39,900', platform: 'flipkart', label: '🏠 Home' },
];

const PLATFORM_STYLES = {
  amazon: {
    color: '#FF9900',
    darkBg: 'rgba(255,153,0,0.12)',
    lightBg: '#FFF7ED',
    label: 'Amazon',
    emoji: '🛒',
    searchBase: 'https://www.amazon.in/s?k=',
    barColor: '#FF9900',
  },
  flipkart: {
    color: '#2874F0',
    darkBg: 'rgba(40,116,240,0.12)',
    lightBg: '#EFF6FF',
    label: 'Flipkart',
    emoji: '📦',
    searchBase: 'https://www.flipkart.com/search?q=',
    barColor: '#2874F0',
  },
};

// Build a combined list of deals for the ticker
const buildDealList = (productOffers = [], productTitle = '') => {
  const extra = productOffers.slice(0, 4).map((offer, i) => ({
    title: productTitle || 'This Product',
    discount: [10, 15, 20, 25][i % 4],
    price: 'Best Price',
    orig: 'Check site',
    platform: i % 2 === 0 ? 'amazon' : 'flipkart',
    label: ['🎯 Match', '💡 AI Pick', '⚡ Offer', '🏷 Save'][i % 4],
    custom: offer,
  }));
  // Duplicate for infinite loop
  const all = [...extra, ...TRENDING_DEALS];
  return [...all, ...all]; // double for seamless loop
};

const DealItem = ({ deal, productTitle }) => {
  const p = PLATFORM_STYLES[deal.platform];
  const query = encodeURIComponent(deal.title === 'This Product' ? productTitle : deal.title);

  return (
    <motion.a
      href={`${p.searchBase}${query}`}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.03, x: 4 }}
      whileTap={{ scale: 0.97 }}
      className="block mb-3 rounded-xl overflow-hidden border cursor-pointer group flex-shrink-0"
      style={{ borderColor: p.color + '30', background: 'white' }}
    >
      {/* Platform header strip */}
      <div
        className="px-3 py-1.5 flex items-center justify-between"
        style={{ background: `linear-gradient(90deg, ${p.color}ee, ${p.color}aa)` }}
      >
        <span className="text-white text-[11px] font-black flex items-center gap-1">
          {p.emoji} {p.label}
        </span>
        <span className="text-white/90 text-[10px] font-bold bg-white/20 px-1.5 py-0.5 rounded-full">
          {deal.discount}% OFF
        </span>
      </div>

      {/* Deal body */}
      <div className="px-3 py-2.5">
        <p className="text-slate-800 text-xs font-bold leading-snug line-clamp-2 mb-1.5">
          {deal.custom || deal.title}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-extrabold" style={{ color: p.color }}>{deal.price}</span>
            {deal.orig !== 'Check site' && (
              <span className="text-slate-400 text-[10px] line-through ml-1.5">{deal.orig}</span>
            )}
          </div>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full border" style={{ color: p.color, borderColor: p.color + '40', background: p.color + '10' }}>
            {deal.label}
          </span>
        </div>
      </div>
    </motion.a>
  );
};

export const LiveDealsTicker = ({ offers = [], productTitle = '' }) => {
  const deals = buildDealList(offers, productTitle);
  const trackRef = useRef(null);

  return (
    <div
      className="rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/[0.06] bg-white/60 dark:bg-white/[0.02] backdrop-blur-sm shadow-sm"
      style={{ height: '100%', minHeight: 520, display: 'flex', flexDirection: 'column' }}
    >
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-slate-100 dark:border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-orange-500" />
          <span className="font-heading font-extrabold text-slate-900 dark:text-white text-sm">Live Deals</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-black text-red-500 uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Platform pills */}
      <div className="px-4 py-2.5 flex gap-2 border-b border-slate-100 dark:border-white/[0.06] flex-shrink-0">
        <span className="px-2.5 py-1 rounded-full text-[10px] font-black" style={{ background: '#FF990018', color: '#FF9900' }}>🛒 Amazon</span>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-black" style={{ background: '#2874F018', color: '#2874F0' }}>📦 Flipkart</span>
      </div>

      {/* Scrolling ticker */}
      <div className="flex-1 overflow-hidden relative px-3 pt-3" style={{ minHeight: 0 }}>
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-6 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, white, transparent)' }} />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-8 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to top, white, transparent)' }} />

        {/* Animated track */}
        <motion.div
          ref={trackRef}
          animate={{ y: [0, -(deals.length / 2) * 95] }}
          transition={{
            duration: deals.length * 2.5,
            repeat: Infinity,
            ease: 'linear',
            repeatType: 'loop',
          }}
        >
          {deals.map((deal, i) => (
            <DealItem key={i} deal={deal} productTitle={productTitle} />
          ))}
        </motion.div>
      </div>

      {/* Footer CTA */}
      <div className="px-4 py-3 border-t border-slate-100 dark:border-white/[0.06] flex-shrink-0">
        <div className="flex gap-2">
          <a
            href={`https://www.amazon.in/s?k=${encodeURIComponent(productTitle || 'deals')}`}
            target="_blank" rel="noreferrer"
            className="flex-1 text-center text-[11px] font-black py-2 rounded-xl transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(90deg,#FF9900,#FF6B00)', color: 'white' }}
          >
            🛒 Amazon
          </a>
          <a
            href={`https://www.flipkart.com/search?q=${encodeURIComponent(productTitle || 'deals')}`}
            target="_blank" rel="noreferrer"
            className="flex-1 text-center text-[11px] font-black py-2 rounded-xl transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(90deg,#2874F0,#1557C0)', color: 'white' }}
          >
            📦 Flipkart
          </a>
        </div>
      </div>
    </div>
  );
};
