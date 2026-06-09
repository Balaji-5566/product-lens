import React from 'react';
import { UrlInput } from '../components/UrlInput';
import { PriceHistoryChart } from '../components/PriceHistoryChart';
import { LiveDealsTicker } from '../components/LiveDealsTicker';
import { 
  ShieldCheck, Zap, BarChart3, Clock, ArrowRight, 
  TrendingUp, Star, Package, Info, CheckCircle, 
  Search, Cpu, Shield, HelpCircle, Mail, Github, Twitter 
} from 'lucide-react';
import { motion } from 'motion/react';

const featureCards = [
  {
    icon: Zap,
    title: 'Live Extraction',
    description: 'No databases. We fetch product details securely the moment you paste the link.',
    gradient: 'from-violet-500 to-indigo-500',
    bgLight: 'bg-violet-50',
    bgDark: 'dark:bg-violet-500/[0.08]',
    textColor: 'text-violet-600 dark:text-violet-400',
    glow: '0 0 40px rgba(139,92,246,0.15)',
  },
  {
    icon: BarChart3,
    title: 'AI Price Analysis',
    description: 'Our AI models generate pros & cons based strictly on the extracted data context.',
    gradient: 'from-blue-500 to-cyan-500',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-500/[0.08]',
    textColor: 'text-blue-600 dark:text-blue-400',
    glow: '0 0 40px rgba(59,130,246,0.15)',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description: 'No tracking, no login, no history stored. Your analysis stays completely private.',
    gradient: 'from-emerald-500 to-teal-500',
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-500/[0.08]',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    glow: '0 0 40px rgba(16,185,129,0.15)',
  },
];

const SUPPORTED_SITES = [
  { name: 'Amazon', color: '#FF9900', bg: '#FFF7ED', darkBg: 'rgba(255,153,0,0.1)', emoji: '🛒' },
  { name: 'Flipkart', color: '#2874F0', bg: '#EFF6FF', darkBg: 'rgba(40,116,240,0.1)', emoji: '📦' },
  { name: 'Meesho', color: '#F43397', bg: '#FFF0F9', darkBg: 'rgba(244,51,151,0.1)', emoji: '🛍️' },
  { name: 'Myntra', color: '#FF3F6C', bg: '#FFF0F3', darkBg: 'rgba(255,63,108,0.1)', emoji: '👗' },
  { name: 'Snapdeal', color: '#E40046', bg: '#FFF0F3', darkBg: 'rgba(228,0,70,0.1)', emoji: '⚡' },
  { name: 'Croma', color: '#00A0A0', bg: '#F0FDFD', darkBg: 'rgba(0,160,160,0.1)', emoji: '📺' },
];

const STATS = [
  { icon: TrendingUp, value: '10K+', label: 'Products Analyzed', color: 'text-indigo-600 dark:text-indigo-400' },
  { icon: Star, value: '4.9★', label: 'Accuracy Rating', color: 'text-amber-500 dark:text-amber-400' },
  { icon: Package, value: '15+', label: 'Platforms Supported', color: 'text-emerald-600 dark:text-emerald-400' },
];

const steps = [
  {
    icon: Search,
    title: 'Find Your Product',
    desc: 'Copy the URL from Amazon, Flipkart, or search directly by name in our terminal.',
    color: 'bg-blue-500'
  },
  {
    icon: Cpu,
    title: 'AI Analysis',
    desc: 'Our Gemini AI engine scrapes the data and identifies hidden patterns and real pros/cons.',
    color: 'bg-indigo-500'
  },
  {
    icon: Shield,
    title: 'Buy with Confidence',
    desc: 'Get an instant verdict on whether the product is worth your money or if you should avoid it.',
    color: 'bg-emerald-500'
  }
];

export const HomePage = ({ onAnalyze, isLoading, history = [] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.3 } }}
      className="flex flex-col overflow-hidden pb-0 relative"
    >
      {/* ─── BACKGROUND DECORATIONS ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-[5%] w-96 h-96 bg-indigo-500/[0.06] dark:bg-indigo-500/[0.08] rounded-full blur-3xl animate-float" />
        <div className="absolute top-32 right-[8%] w-80 h-80 bg-violet-500/[0.05] dark:bg-violet-500/[0.07] rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute bottom-20 left-[25%] w-72 h-72 bg-cyan-500/[0.04] dark:bg-cyan-500/[0.06] rounded-full blur-3xl animate-float" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-indigo-500/[0.04] to-transparent rounded-full blur-3xl" />
      </div>

      {/* ─── HERO ─── */}
      <section className="min-h-[80vh] flex flex-col justify-center pt-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 relative z-10 px-4"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/60 dark:border-indigo-500/20 rounded-full mb-8 text-indigo-600 dark:text-indigo-400 text-sm font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            AI-Powered Smart Shopping Intelligence
          </motion.div>

          {/* Logo Icon */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center justify-center p-4 bg-white/80 dark:bg-white/[0.05] backdrop-blur-xl rounded-3xl mb-8 border border-slate-200/60 dark:border-white/[0.08] shadow-2xl shadow-indigo-500/10"
          >
            <div className="p-3 bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 rounded-2xl shadow-lg shadow-indigo-500/40">
              <ShieldCheck className="h-9 w-9 text-white" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.05]"
          >
            ProductLens
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium mb-8"
          >
            Paste any product URL or search by name. Get instant{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">AI analysis</span>{' '}
            of pricing, reviews & seller credibility.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-8 mb-2"
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ─── SEARCH BAR ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="px-4 mb-10 relative z-20"
        >
          <UrlInput onSubmit={onAnalyze} isLoading={isLoading} />
        </motion.div>

        {/* ─── SUPPORTED SITES ─── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-2.5 px-4 mb-12"
        >
          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-1">Works with:</span>
          {SUPPORTED_SITES.map((site) => (
            <span
              key={site.name}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border"
              style={{
                background: site.bg,
                borderColor: site.color + '30',
                color: site.color,
              }}
            >
              {site.emoji} {site.name}
            </span>
          ))}
        </motion.div>
      </section>

      {/* ─── RECENT HISTORY ─── */}
      {history.length > 0 && (
        <section className="max-w-5xl mx-auto w-full px-4 mb-24 relative z-10">
          <div className="flex items-center justify-center text-slate-400 dark:text-slate-500 mb-8">
            <Clock className="w-4 h-4 mr-2" />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">Recent Analyses</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {history.map((item) => (
              <motion.div
                key={item.id}
                onClick={() => onAnalyze(item.url)}
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.99 }}
                className="glass-card p-5 flex items-center cursor-pointer border border-slate-200/50 dark:border-white/[0.04] hover:border-indigo-300/60 dark:hover:border-indigo-500/20 group transition-all duration-300"
              >
                <div className="w-14 h-14 flex-shrink-0 bg-white dark:bg-white/[0.04] rounded-2xl overflow-hidden border border-slate-100/80 dark:border-white/[0.04] flex items-center justify-center mr-5">
                  {item.image_url ? (
                    <img src={item.image_url} alt="" className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-screen p-2" />
                  ) : (
                    <ShieldCheck className="w-6 h-6 text-slate-300 dark:text-slate-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 dark:text-slate-100 truncate text-base leading-tight">{item.title}</p>
                  <p className="text-indigo-600 dark:text-indigo-400 font-black text-sm mt-1">
                    {item.price !== 'Unavailable' ? `${item.currency !== 'Unavailable' ? item.currency : ''} ${item.price}` : 'Price N/A'}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors duration-300 ml-3" />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ─── LIVE DEALS PULSE ─── */}
      <section id="deals" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 dark:bg-rose-500/10 rounded-full mb-4">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-rose-500">Live Pulse</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Real-time <span className="text-rose-500">Deals</span></h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">Our AI bots are constantly scanning the web for price drops and verified offers.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
             <div className="lg:col-span-1 glass-card p-8 border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-transparent">
                <div className="p-4 bg-indigo-500/10 rounded-2xl w-fit mb-6">
                   <Zap className="w-8 h-8 text-indigo-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">Why monitor live?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  Prices on Amazon and Flipkart change up to 10 times a day. Our live ticker ensures you never miss a lightning deal or a sudden price glitch.
                </p>
                <div className="space-y-4">
                  {[
                    'Instant Price Drop Alerts',
                    'Verified Seller Only',
                    'Stock Availability Tracking'
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      {item}
                    </div>
                  ))}
                </div>
             </div>
             
             <div className="lg:col-span-2 relative group">
                {/* Animated Gradient Border */}
                <div className="absolute -inset-[2px] bg-gradient-to-r from-indigo-500 via-rose-500 to-indigo-500 rounded-[2.1rem] opacity-30 group-hover:opacity-100 blur-sm group-hover:blur-md transition-all duration-700 animate-gradient-x" />
                
                <div className="relative h-[500px] overflow-hidden rounded-[2rem] border border-slate-200/60 dark:border-white/[0.06] shadow-2xl bg-white dark:bg-[#0a0a0a]">
                   <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-[#0a0a0a] z-10 pointer-events-none" />
                   <div className="scale-[0.85] -mt-10 group-hover:scale-[0.88] transition-transform duration-700 origin-top">
                      <LiveDealsTicker />
                   </div>
                   {/* Status Overlay */}
                   <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">Active Scan</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="process" className="py-24 bg-slate-50/50 dark:bg-white/[0.02] border-y border-slate-200/50 dark:border-white/[0.04] relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-4">
              <Info className="w-3 h-3 text-indigo-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">The Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">How it works</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">Three simple steps to transform your shopping experience with data-driven AI.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-dashed-line opacity-20" />
            
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative z-10 text-center flex flex-col items-center"
              >
                <div className={`w-20 h-20 ${step.color} rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/10 mb-8 transform rotate-3 hover:rotate-0 transition-transform duration-300`}>
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{step.desc}</p>
                <div className="mt-4 text-[10px] font-black text-slate-300 dark:text-slate-700">0{idx + 1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT US ─── */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 rounded-full mb-6">
              <Star className="w-3 h-3 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Our Vision</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight">
              AI-Powered <br /> 
              <span className="gradient-text">Transparency</span> in Every Cart.
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-indigo-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Anti-Hallucination Engine</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">We prioritize raw data scraping over AI assumptions, ensuring price history is real.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Sentiment Scraper</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Our bots read thousands of reviews in seconds to spot common manufacturing defects.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-4 rotate-2 transform hover:rotate-0 transition-all duration-500 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 border-indigo-500/20">
               <PriceHistoryChart currentPrice="₹1,30,999" isDemoMode={true} />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* ─── PRICE TREND PREVIEW ─── */}
      <motion.div
        id="features"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="max-w-5xl mx-auto w-full px-4 mb-24 relative z-10"
      >
        <div className="flex items-center justify-center mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200/80 dark:via-white/[0.06] to-transparent" />
          <div className="flex items-center gap-2 px-4 py-1.5 mx-4 bg-white/60 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] rounded-full backdrop-blur-sm">
            <BarChart3 className="w-3.5 h-3.5 text-indigo-500" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Price Trend Simulator</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200/80 dark:via-white/[0.06] to-transparent" />
        </div>
        <PriceHistoryChart currentPrice="" isDemoMode={true} />
      </motion.div>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-24 bg-white dark:bg-black/20 border-t border-slate-200/50 dark:border-white/[0.04]">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-16">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Frequently Asked</h2>
            <p className="text-slate-500 font-medium text-sm">Quick answers about ProductLens.</p>
          </div>
          
          <div className="grid gap-4">
            {[
              { q: "Is it free to use?", a: "Yes, ProductLens is completely free and requires no registration." },
              { q: "Does it work on mobile?", a: "Absolutely. Our terminal-style UI is fully responsive for all devices." },
              { q: "How accurate is the AI?", a: "We use the latest Gemini 2.0 Pro models for analysis, providing 95%+ accuracy based on current data." }
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-6 border-slate-200/50 dark:border-white/[0.04]">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
