"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white via-white to-orange-50/50">
      
      {/* Main Content */}
      <div className="container mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28 lg:pt-36 lg:pb-36 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Column */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-2 max-w-2xl mx-auto lg:mx-0">
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-[4rem] font-extrabold text-slate-900 leading-tight tracking-tight font-[family-name:var(--font-outfit)]"
            >
              Hit your protein goals.<br className="hidden md:block" />
              Without thinking about food.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mt-6 pt-2"
            >
              NutriSwiggy plans your meals, tracks your macros, and orders everything from Swiggy — automatically.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto pt-2 mt-8 relative"
            >
              {/* Subtle hover glow ring around primary button */}
              <div className="absolute inset-0 bg-orange-500 rounded-lg blur opacity-0 hover:opacity-20 transition-opacity duration-300 pointer-events-none"></div>
              
              <a href="#early-access" className="w-full sm:w-auto bg-[#ff6b2c] text-white px-8 py-4 rounded-lg text-[15px] font-bold hover:bg-[#e85a1e] hover:scale-105 transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-orange-500/30 flex items-center justify-center relative z-10">
                Generate My Plan
              </a>
              <a href="#how-it-works" className="w-full sm:w-auto bg-transparent text-slate-700 border-2 border-slate-200 px-8 py-3.5 rounded-lg text-[15px] font-bold hover:bg-slate-50 hover:border-slate-300 hover:scale-105 transition-all duration-200 flex items-center justify-center relative z-10">
                See How It Works
              </a>
            </motion.div>

          </div>

          {/* Right Column - Premium Mockup */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:w-[480px] perspective-1000 lg:ml-auto mt-8 lg:mt-0">
            
            {/* Soft Radial Glow behind mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-400/15 blur-[100px] rounded-full -z-10" />




            
            {/* Main Mockup Card */}
            <motion.div 
              initial={{ opacity: 0, x: 40, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: -2 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="relative bg-white rounded-[2rem] p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 w-full transform-gpu transition-all duration-500 hover:rotate-[-1deg] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]"
            >
              
              {/* Header */}
              <div className="mb-5 flex justify-between items-center px-1 pt-1">
                <div>
                  <p className="text-[11px] font-bold text-[#ff6b2c] tracking-widest uppercase mb-1">Today's Menu</p>
                  <h3 className="text-lg font-extrabold text-slate-900">Your Auto-Plan</h3>
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
                  <span className="text-sm font-bold text-slate-600">JS</span>
                </div>
              </div>

              {/* Meals List */}
              <div className="space-y-3 mb-6">
                
                {/* Breakfast */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4 transition-colors hover:bg-slate-100/60">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl shrink-0">🍳</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-400 mb-0.5">BREAKFAST</p>
                    <h4 className="text-[14px] font-bold text-slate-900 truncate">Moong Dal Chilla</h4>
                    <p className="text-[13px] font-semibold text-slate-500 mt-0.5">₹120</p>
                  </div>
                  <div className="bg-orange-100 text-[#e85a1e] px-2.5 py-1.5 rounded-lg flex flex-col items-center justify-center shrink-0 min-w-[50px]">
                    <span className="text-[13px] font-bold leading-none">32g</span>
                    <span className="text-[9px] font-bold uppercase mt-1">PRO</span>
                  </div>
                </div>

                {/* Lunch */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4 transition-colors hover:bg-slate-100/60">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl shrink-0">🥗</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-400 mb-0.5">LUNCH</p>
                    <h4 className="text-[14px] font-bold text-slate-900 truncate">Grilled Chicken Salad</h4>
                    <p className="text-[13px] font-semibold text-slate-500 mt-0.5">₹240</p>
                  </div>
                  <div className="bg-orange-100 text-[#e85a1e] px-2.5 py-1.5 rounded-lg flex flex-col items-center justify-center shrink-0 min-w-[50px]">
                    <span className="text-[13px] font-bold leading-none">45g</span>
                    <span className="text-[9px] font-bold uppercase mt-1">PRO</span>
                  </div>
                </div>

                {/* Dinner */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4 transition-colors hover:bg-slate-100/60">
                  <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-xl shrink-0">🥘</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-400 mb-0.5">DINNER</p>
                    <h4 className="text-[14px] font-bold text-slate-900 truncate">Paneer Tikka Bowl</h4>
                    <p className="text-[13px] font-semibold text-slate-500 mt-0.5">₹280</p>
                  </div>
                  <div className="bg-orange-100 text-[#e85a1e] px-2.5 py-1.5 rounded-lg flex flex-col items-center justify-center shrink-0 min-w-[50px]">
                    <span className="text-[13px] font-bold leading-none">43g</span>
                    <span className="text-[9px] font-bold uppercase mt-1">PRO</span>
                  </div>
                </div>

              </div>

              {/* Summary Row */}
              <div className="flex items-center justify-between px-2 mb-5">
                <span className="text-[13px] font-bold text-slate-500">Total macros & cost</span>
                <span className="text-[14px] font-extrabold text-slate-900">120g protein • ₹640</span>
              </div>

              {/* Mockup CTA */}
              <button className="w-full bg-slate-900 text-white rounded-xl py-4 text-[14px] font-bold hover:bg-slate-800 transition-colors shadow-lg flex items-center justify-center gap-2 group">
                Order Full Day Plan
                <svg className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Platform & Partners Bar (Kept simple) */}
      <div className="border-t border-slate-200/50 bg-white/40 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-6 py-5 flex flex-wrap justify-center items-center gap-3 md:gap-4 text-[13px] text-slate-500 font-medium">
          <span>Powered by</span>
          
          <div className="flex items-center gap-1.5 opacity-90 grayscale-[0.2] hover:grayscale-0 transition-all">
            <svg className="w-4 h-4 text-[#fc8019]" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 2C9.373 2 4 7.373 4 14c0 8.4 12 16 12 16s12-7.6 12-16c0-6.627-5.373-12-12-12zm0 16c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z"/>
            </svg>
            <span className="font-bold text-slate-800 tracking-tight">Swiggy Food</span>
          </div>

          <span className="italic px-1">and</span>

          <div className="flex items-center gap-1.5 opacity-90 grayscale-[0.2] hover:grayscale-0 transition-all">
            <span className="text-[#fc8019] text-lg leading-none">⚡</span>
            <span className="font-bold text-slate-800 tracking-tight">Instamart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
