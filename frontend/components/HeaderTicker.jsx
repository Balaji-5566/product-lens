import React from 'react';
import { motion } from 'motion/react';
import { Zap, ShoppingBag } from 'lucide-react';

const DEALS = [
  { title: 'iPhone 15 Pro', discount: '₹5,000 Off', platform: 'Amazon' },
  { title: 'Sony PS5 Console', discount: 'Flash Sale', platform: 'Flipkart' },
  { title: 'MacBook Air M2', discount: '15% Discount', platform: 'Amazon' },
  { title: 'Samsung S23 Ultra', discount: 'Price Drop', platform: 'Flipkart' },
  { title: 'AirPods Pro 2', discount: 'Limited Deal', platform: 'Amazon' },
  { title: 'iPad Pro M2', discount: 'Bank Offer', platform: 'Flipkart' },
  { title: 'LG OLED TV', discount: '40% Off', platform: 'Amazon' },
  { title: 'Dyson V15', discount: 'New Launch', platform: 'Flipkart' },
];

export const HeaderTicker = () => {
  // Duplicate list for infinite loop
  const scrollingDeals = [...DEALS, ...DEALS, ...DEALS];

  return (
    <div className="w-full bg-slate-900 dark:bg-indigo-950/40 border-b border-white/5 py-2.5 overflow-hidden flex items-center relative z-40">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-900 dark:from-indigo-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-900 dark:from-indigo-950 to-transparent z-10 pointer-events-none" />
      
      <div className="flex items-center gap-6 flex-shrink-0 px-4">
        <div className="flex items-center gap-2 text-indigo-400 whitespace-nowrap">
           <Zap className="w-3.5 h-3.5 fill-current animate-pulse" />
           <span className="text-[10px] font-black uppercase tracking-widest">Market Live</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
      </div>

      <motion.div 
        className="flex items-center gap-12 whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {scrollingDeals.map((deal, idx) => (
          <div key={idx} className="flex items-center gap-3">
             <ShoppingBag className="w-3.5 h-3.5 text-slate-500" />
             <span className="text-[11px] font-bold text-slate-300">
               {deal.title} 
               <span className="ml-2 text-emerald-400">{deal.discount}</span>
               <span className="ml-2 text-[9px] text-slate-500 font-black uppercase tracking-tighter opacity-50">@{deal.platform}</span>
             </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
