/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HomePage } from './pages/HomePage';
import { ResultPage } from './pages/ResultPage';
import { LoadingState } from './components/LoadingState';
import { ErrorCard } from './components/ErrorCard';
import { Footer } from './components/Footer';
import { HeaderTicker } from './components/HeaderTicker';
import { analyzeProduct } from './services/api';
import { ShieldCheck, Moon, Sun, Menu } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('trustcart_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const saveToHistory = (url, data) => {
    const product = data.product;
    const newItem = {
      id: Date.now(),
      url,
      title: product.title,
      price: product.price,
      currency: product.currency,
      image_url: product.image_url,
      timestamp: Date.now()
    };
    
    setHistory(prev => {
      const filtered = prev.filter(item => item.url !== url);
      const updated = [newItem, ...filtered].slice(0, 4);
      try {
        localStorage.setItem('trustcart_history', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleAnalyze = async (url) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeProduct(url);
      setResult(data);
      saveToHistory(url, data);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'An unexpected error occurred while analyzing the product.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setResult(null);
    setError(null);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-400">
      {/* ─── PREMIUM HEADER ─── */}
      <header className="py-4 px-6 lg:px-10 flex items-center justify-between z-50 sticky top-0 backdrop-blur-2xl border-b transition-all duration-400"
        style={{
          background: 'var(--header-bg)',
          borderColor: 'var(--header-border)',
        }}
      >
        <div className="flex items-center gap-12">
          <motion.div 
            className="flex items-center cursor-pointer group" 
            onClick={resetState}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative p-2.5 bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 rounded-xl mr-3 shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
              <ShieldCheck className="h-5 w-5 text-white" />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity -z-10" />
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 uppercase">
              ProductLens
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Features', id: '#features' },
              { label: 'How it Works', id: '#process' },
              { label: 'Live Deals', id: '#deals' },
              { label: 'About', id: '#about' },
              { label: 'FAQ', id: '#faq' }
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.id}
                whileHover={{ y: -1 }}
                className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-indigo-500 transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9, rotate: 180 }}
            className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all duration-300 border border-slate-200/60 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 backdrop-blur-sm"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </motion.button>
          
          <button className="lg:hidden p-2.5 rounded-xl bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300">
            <Menu className="w-[18px] h-[18px]" />
          </button>
        </div>
      </header>

      {/* ─── LIVE MARKET TICKER ─── */}
      <HeaderTicker />

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 flex flex-col mt-6">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingState key="loading" />
          ) : error ? (
            <ErrorCard key="error" message={error} onRetry={resetState} />
          ) : result ? (
            <ResultPage key="result" result={result} onReset={resetState} />
          ) : (
            <HomePage key="home" onAnalyze={handleAnalyze} isLoading={isLoading} history={history} />
          )}
        </AnimatePresence>
      </main>

      {/* ─── GLOBAL FOOTER ─── */}
      <Footer />
    </div>
  );
}
