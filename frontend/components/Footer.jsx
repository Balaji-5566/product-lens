import React from 'react';
import { ShieldCheck, Twitter, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="pt-24 pb-12 bg-slate-900 dark:bg-[#020202] text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
               <ShieldCheck className="w-8 h-8 text-indigo-500" />
               <span className="text-2xl font-black tracking-tighter uppercase">ProductLens</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-8">
              Building the future of honest e-commerce. Our mission is to protect consumers from fake reviews and price manipulation using ethical AI.
            </p>
            <div className="flex gap-4">
              <motion.div whileHover={{ y: -3 }} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <Twitter className="w-5 h-5 text-slate-400" />
              </motion.div>
              <motion.div whileHover={{ y: -3 }} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <Github className="w-5 h-5 text-slate-400" />
              </motion.div>
              <motion.div whileHover={{ y: -3 }} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                <Mail className="w-5 h-5 text-slate-400" />
              </motion.div>
            </div>
          </div>
          
          <div>
            <h5 className="font-black text-xs uppercase tracking-[0.2em] text-indigo-500 mb-6">Product</h5>
            <ul className="space-y-4 text-slate-400 font-medium text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Price Analysis</li>
              <li className="hover:text-white cursor-pointer transition-colors">Review Scraper</li>
              <li className="hover:text-white cursor-pointer transition-colors">Live Deals</li>
              <li className="hover:text-white cursor-pointer transition-colors">API Docs</li>
            </ul>
          </div>

          <div>
            <h5 className="font-black text-xs uppercase tracking-[0.2em] text-emerald-500 mb-6">Company</h5>
            <ul className="space-y-4 text-slate-400 font-medium text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Support</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
            © 2026 TRUSTCART AI. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2 text-slate-500">
             <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest">Global Node: Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
