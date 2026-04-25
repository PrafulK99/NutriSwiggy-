import React from 'react';

const features = [
  {
    title: "Remembers your history",
    description: "Learns from what you eat, like, skip, and reorder.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    )
  },
  {
    title: "Adapts to your patterns",
    description: "Adjusts portions, timing, and suggestions over time.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    )
  },
  {
    title: "Proactive nudges",
    description: "Alerts you before you go off track.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
    )
  },
  {
    title: "Natural language adjustments",
    description: "Tell it what you want, in your own words.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
      </svg>
    )
  }
];

export default function AIAgent() {
  return (
    <section id="demo" className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Top 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Phone Mockup & Notification */}
          <div className="relative w-full max-w-[340px] mx-auto lg:mx-0 perspective-1000">
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-orange-100/50 rounded-full blur-3xl transform -translate-y-4"></div>
            
            {/* Tilted Phone Mockup */}
            <div className="relative bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-800 rotate-[-5deg] transform-gpu overflow-hidden h-[540px] w-[280px] mx-auto transition-transform hover:rotate-[-2deg] duration-500">
              
              {/* Phone Notch */}
              <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                <div className="w-24 h-5 bg-slate-900 rounded-b-xl"></div>
              </div>

              {/* Phone screen background - deep gradient matching lockscreen */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1c29] via-[#4a2b29] to-[#fc8019] rounded-[2rem] overflow-hidden m-2 z-0">
                {/* Time/Date overlay */}
                <div className="pt-16 text-center text-white/90">
                  <p className="text-sm font-medium tracking-wide">Tuesday, 21 May</p>
                  <h1 className="text-7xl font-light tracking-tight mt-1 mb-1">9:41</h1>
                </div>
              </div>
            </div>

            {/* Notification Overlay Card */}
            <div className="absolute top-1/2 left-0 right-[-2rem] -translate-y-[40%] bg-white/95 backdrop-blur-md rounded-[1.25rem] p-4.5 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] border border-slate-100 transform-gpu rotate-[-1deg] transition-transform hover:scale-105 z-30">
              <div className="flex justify-between items-start mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-[#0f172a] rounded-lg flex items-center justify-center shadow-sm">
                     <svg className="w-4 h-4 text-white" viewBox="0 0 32 32" fill="currentColor">
                       <path d="M16 2C9.373 2 4 7.373 4 14c0 8.4 12 16 12 16s12-7.6 12-16c0-6.627-5.373-12-12-12zm0 16c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z"/>
                     </svg>
                  </div>
                  <span className="font-semibold text-slate-800 text-[13px]">NutriSwiggy</span>
                </div>
                <span className="text-[11px] text-slate-400 font-medium">now</span>
              </div>
              <p className="text-[15px] font-medium text-slate-900 leading-snug mb-3.5 pr-4">
                You're 22g short on protein.<br />Here's your dinner.
              </p>
              <div className="flex items-center justify-between text-[13px] pt-1">
                <span className="font-semibold text-[#0f172a]">View Dinner</span>
                <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column - Text & Features */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:pl-6">
            <span className="text-[#ff6b2c] font-bold text-[13px] tracking-widest uppercase mb-4">
              STATEFUL AI AGENT
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0f172a] leading-tight tracking-tight mb-10">
              Your nutrition, on autopilot.
            </h2>
            
            <div className="flex flex-col gap-8 w-full max-w-md mx-auto lg:mx-0">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-5">
                  <div className="w-[3.25rem] h-[3.25rem] rounded-full bg-[#0f172a] flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md">
                    {feature.icon}
                  </div>
                  <div className="flex flex-col items-start text-left">
                    <h3 className="text-[19px] font-bold text-slate-900 mb-1.5">{feature.title}</h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <div id="early-access" className="mt-24 md:mt-32 w-full mx-auto bg-gradient-to-r from-[#fc8019] to-[#ff5100] rounded-[2rem] p-8 md:p-12 shadow-[0_20px_50px_-12px_rgba(252,128,25,0.4)] relative overflow-hidden group">
          {/* Decorative subtle stars/sparkles in background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full blur-sm"></div>
             <div className="absolute bottom-10 left-1/3 w-6 h-6 bg-white rounded-full blur-md"></div>
             <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-white rounded-full blur-[2px]"></div>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-6 lg:w-1/2">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0 border border-white/30 group-hover:scale-110 transition-transform duration-500">
                 <span className="text-4xl text-white">🚀</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-[1.15] tracking-tight">
                Ship your nutrition goals,<br className="hidden sm:block lg:hidden xl:block" /> not just orders.
              </h3>
            </div>
            
            <div className="w-full lg:w-auto flex flex-col items-center lg:items-end">
              <div className="w-full sm:w-[420px] bg-white rounded-full p-2 flex items-center shadow-lg transition-transform focus-within:scale-[1.02]">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-transparent px-5 py-3 text-slate-800 font-medium outline-none text-[15px] placeholder:text-slate-400 placeholder:font-normal"
                />
                <button className="bg-[#0f172a] text-white px-7 py-3.5 rounded-full text-[15px] font-bold hover:bg-slate-800 transition-colors shrink-0 flex items-center gap-2 shadow-sm">
                  Get Early Access
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
              </div>
              <p className="text-white/90 text-sm mt-4 text-center lg:text-right w-full font-medium">
                Be the first to experience NutriSwiggy.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
