import React, { useState, useEffect } from "react";
import {
  CheckCircle2, XCircle, AlertTriangle,
  IndianRupee, Package, Store, Star,
} from "lucide-react";
import { PriceHistoryChart } from "../components/PriceHistoryChart";
import { ProductHero } from "../components/ProductHero";
import { AIInsights } from "../components/AIInsights";
import { ComparisonView } from "../components/ComparisonView";
import { LiveDealsTicker } from "../components/LiveDealsTicker";
import { analyzeProduct, compareProducts } from "../services/api";
import { motion, AnimatePresence } from "motion/react";
import { Search, Loader2, X } from "lucide-react";

// ─── Animation Variants ───────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 28 } },
};

// ─── KPI Card ─────────────────────────────────────────────────────────────────
const KpiCard = ({ title, value, subtitle, icon, iconGradient, valueClass = "" }) => (
  <motion.div variants={itemVariants} className="glass-card p-5 md:p-6 flex flex-col justify-between group h-full">
    <div className="flex items-center gap-2.5 mb-4">
      <span className={`p-2 rounded-xl bg-gradient-to-br ${iconGradient} shadow-sm`}>
        {React.cloneElement(icon, { className: "w-4 h-4 text-white" })}
      </span>
      <span className="uppercase tracking-[0.12em] text-[11px] font-bold text-slate-400 dark:text-slate-500">{title}</span>
    </div>
    <div>
      <div className={`text-xl md:text-2xl font-heading font-extrabold text-slate-900 dark:text-white truncate ${valueClass}`}>
        {value}
      </div>
      <div className="mt-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">{subtitle}</div>
    </div>
  </motion.div>
);

// ─── Verdict helpers ───────────────────────────────────────────────────────────
// Helper: handles both "InStock" (schema.org) and "In Stock" (plain text)
const isInStock = (availability = "") =>
  availability?.toLowerCase().replace(/\s/g, "").includes("instock");

// Helper to detect a positive/neutral/negative verdict regardless of phrasing
const getVerdictTheme = (verdict = "") => {
  const v = verdict.toLowerCase();
  const isGood = v.includes("good") || v.includes("buy") || v.includes("recommend")
    || v.includes("great") || v.includes("excellent") || v.includes("solid")
    || v.includes("worth") || v.includes("reasonable") || v.includes("decent")
    || v.includes("value") || v.includes("reliable");
  const isCaution = v.includes("careful") || v.includes("caution") || v.includes("check")
    || v.includes("insufficient") || v.includes("warning") || v.includes("consider")
    || v.includes("limited") || v.includes("mixed") || v.includes("moderate");
  const isBad = v.includes("avoid") || v.includes("bad") || v.includes("poor")
    || v.includes("overpriced") || v.includes("error") || v.includes("unavailable");

  if (isGood && !isBad)
    return {
      border: "border-emerald-500/15 dark:border-emerald-500/10",
      bg: "from-emerald-500/8 to-teal-500/4 dark:from-emerald-500/[0.06] dark:to-teal-500/[0.02]",
      text: "text-emerald-600 dark:text-emerald-400",
      icon: <CheckCircle2 className="w-7 h-7 text-emerald-500" />,
    };
  if (isCaution || (!isGood && !isBad))
    return {
      border: "border-amber-500/15 dark:border-amber-500/10",
      bg: "from-amber-500/8 to-orange-500/4 dark:from-amber-500/[0.06] dark:to-orange-500/[0.02]",
      text: "text-amber-600 dark:text-amber-400",
      icon: <AlertTriangle className="w-7 h-7 text-amber-500" />,
    };
  return {
    border: "border-red-500/15 dark:border-red-500/10",
    bg: "from-red-500/8 to-rose-500/4 dark:from-red-500/[0.06] dark:to-rose-500/[0.02]",
    text: "text-red-600 dark:text-red-400",
    icon: <XCircle className="w-7 h-7 text-red-500" />,
  };
};

// ─── Main Component ────────────────────────────────────────────────────────────
export const ResultPage = ({ result, onReset }) => {
  const [isComparing, setIsComparing] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [secondQuery, setSecondQuery] = useState("");
  const [isAnalyzingSecond, setIsAnalyzingSecond] = useState(false);
  const [secondResult, setSecondResult] = useState(null);
  const [comparison, setComparison] = useState(null);

  const { product, pros, cons, offers = [], verdict, shortTitle = '', highlights = [] } = result;
  const theme = getVerdictTheme(verdict);

  const handleStartComparison = () => {
    setShowSearch(true);
    setTimeout(() => {
      const el = document.getElementById("second-search");
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleCompare = async (e) => {
    e.preventDefault();
    if (!secondQuery.trim()) return;

    setIsAnalyzingSecond(true);
    try {
      const res2 = await analyzeProduct(secondQuery);
      setSecondResult(res2);
      const comp = await compareProducts(result, res2);
      setComparison(comp);
      setIsComparing(true);
      setShowSearch(false);
    } catch (error) {
      console.error("Comparison Error:", error);
    } finally {
      setIsAnalyzingSecond(false);
    }
  };

  if (isComparing && secondResult) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 pb-24 w-full pt-8">
        <ComparisonView
          p1={result}
          p2={secondResult}
          comparison={comparison}
          onBack={() => setIsComparing(false)}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 15 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 0.3 } }}
      className="max-w-[1560px] mx-auto px-4 pb-24 w-full"
    >
      {/* ── MAIN LAYOUT: content + sidebar ────────────────────────────── */}
      <div className="flex gap-6 items-start">

        {/* ── LEFT: main content ──────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
      {/* ── 1. PRODUCT HERO ───────────────────────────────────────────────── */}
      <ProductHero
        product={product}
        verdict={verdict}
        onReset={onReset}
        shortTitle={result.shortTitle}
        highlights={result.highlights}
        onCompare={handleStartComparison}
      />

      {/* Comparison Search Overlay (MODAL) */}
      {showSearch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
          >
            <div className="p-6 md:p-8 bg-gradient-to-br from-indigo-50 dark:from-indigo-500/10 to-white dark:to-slate-900">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-heading font-black text-slate-900 dark:text-white">Compare Products</h3>
                  <p className="text-sm text-slate-500 mt-1">Enter a URL or product name to start a side-by-side analysis.</p>
                </div>
                <button onClick={() => setShowSearch(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <form onSubmit={handleCompare} className="relative mt-4">
                <input
                  id="second-search"
                  type="text"
                  value={secondQuery}
                  onChange={(e) => setSecondQuery(e.target.value)}
                  placeholder="Paste Amazon or Flipkart link..."
                  className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-white/10 rounded-2xl px-5 py-5 text-base font-bold focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all pr-36"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={isAnalyzingSecond || !secondQuery.trim()}
                  className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center"
                >
                  {isAnalyzingSecond ? (
                    <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                  ) : (
                    'Compare'
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── 2. AI INSIGHTS (pros / cons / scores / offers) ─────────────────── */}
      <AIInsights pros={pros} cons={cons} verdict={verdict} offers={offers} productTitle={shortTitle || product?.title || ''} />

      {/* ── 3. AI VERDICT BANNER ──────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, type: "spring", stiffness: 300, damping: 28 }}
        className={`glass-card p-7 md:p-8 mb-5 bg-gradient-to-br border ${theme.border} ${theme.bg} relative overflow-hidden`}
      >
        {/* Giant watermark icon */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-[0.04] scale-[2] pointer-events-none">
          {theme.icon}
        </div>
      <div className="flex items-center gap-5 relative z-10">
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.4 }}
            className="flex-shrink-0 bg-white/80 dark:bg-white/[0.06] p-3.5 rounded-2xl shadow-sm border border-black/5 dark:border-white/5"
          >
            {theme.icon}
          </motion.div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] mb-1 text-slate-400 dark:text-slate-500">AI Verdict</p>
            <p className={`text-xl md:text-2xl font-heading font-extrabold tracking-tight leading-snug ${theme.text}`}>
              {verdict}
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── 4. KPI ROW ────────────────────────────────────────────────────── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-5"
      >
        <KpiCard
          title={product.url === "search" ? "Est. Price" : "Current Price"}
          value={product.price !== "Unavailable" 
            ? (/\d/.test(product.price) ? `₹${product.price}` : product.price) 
            : "N/A"}
          subtitle={product.url === "search" ? "Typical Range" 
            : !(/\d/.test(product.price)) ? "Check Retailer"
            : (product.currency && product.currency !== "Unavailable" && product.currency !== "INR") ? product.currency 
            : "Indian Rupee (INR)"}
          icon={<IndianRupee />}
          iconGradient="from-indigo-500 to-blue-500"
          valueClass="text-indigo-600 dark:text-indigo-400"
        />
        <KpiCard
          title={product.url === "search" ? "Category" : "Seller"}
          value={product.seller && product.seller !== "Unavailable" ? product.seller : "Unknown seller"}
          subtitle={product.url === "search" ? "Product Field" : "Merchant record"}
          icon={<Store />}
          iconGradient="from-violet-500 to-purple-500"
        />
        <KpiCard
          title="Availability"
          value={isInStock(product.availability) ? "In Stock" : (product.availability && product.availability !== "Unavailable" ? product.availability.replace(/([A-Z])/g, " $1").trim() : "Unknown")}
          subtitle={product.url === "search" ? "-" : isInStock(product.availability) ? "Ready to ship" : "Check availability"}
          icon={<Package />}
          iconGradient={isInStock(product.availability) ? "from-emerald-500 to-teal-500" : "from-slate-500 to-slate-600"}
          valueClass={isInStock(product.availability) ? "text-emerald-600 dark:text-emerald-400" : ""}
        />
        <KpiCard
          title={product.url === "search" ? "Type Info" : "Rating"}
          value={product.rating !== "Unavailable" ? product.rating : "N/A"}
          subtitle={product.url === "search" ? "General Insight" : product.review_count !== "Unavailable" ? `${product.review_count} reviews` : "No reviews found"}
          icon={<Star />}
          iconGradient="from-amber-500 to-orange-500"
          valueClass="text-amber-600 dark:text-amber-400"
        />
      </motion.div>

      {/* ── 5. PRICE VOLATILITY CHART ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-5"
      >
        <PriceHistoryChart
          currentPrice={
            product.price !== "Unavailable"
              ? `${product.currency !== "Unavailable" ? product.currency : ""} ${product.price}`
              : "Unavailable"
          }
        />
      </motion.div>

        </div>{/* end left main content */}

        {/* ── RIGHT: Live Deals Ticker Sidebar ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="hidden xl:block w-72 flex-shrink-0 sticky top-24"
          style={{ maxHeight: 'calc(100vh - 120px)' }}
        >
          <LiveDealsTicker
            offers={offers}
            productTitle={shortTitle || product?.title || ''}
          />
        </motion.div>

      </div>{/* end flex row */}
    </motion.div>
  );
};

