import React from 'react';

export default function CTA() {
  return (
    <section className="bg-gradient-to-b from-white to-orange-50/40 py-24 border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight mb-6">
            Stop guessing your meals.<br className="hidden sm:block" />
            Start hitting your goals.
          </h2>
          
          <p className="text-lg md:text-xl text-slate-500 mb-10 leading-relaxed max-w-2xl">
            Let AI plan, optimize, and order your meals — so you can focus on your life.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 w-full sm:w-auto">
            <a href="#early-access" className="w-full sm:w-auto bg-[#ff6b2c] text-white px-8 py-4 rounded-full text-base font-bold hover:bg-[#e85a1e] transition-colors shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
              Generate My Plan
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a href="#how-it-works" className="w-full sm:w-auto bg-white text-slate-700 border-2 border-slate-200 px-8 py-3.5 rounded-full text-base font-bold hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2">
              See how it works
            </a>
          </div>
          
          <div className="flex items-center gap-2 text-[13px] text-slate-400 font-medium">
            <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>No credit card required • Takes less than 30 seconds</span>
          </div>
          
        </div>
      </div>
    </section>
  );
}
