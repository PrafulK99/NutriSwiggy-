import React from 'react';

export default function Problem() {
  return (
    <section id="problem" className="bg-white py-16 lg:py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-[32px] font-bold text-[#0f172a] tracking-tight">
            Why most healthy eating plans fail
          </h2>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white border border-slate-100/80 rounded-3xl p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] flex gap-5 items-start h-full hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] transition-shadow">
            <div className="w-[4.5rem] h-[4.5rem] bg-gradient-to-br from-[#fff1eb] to-[#ffebd9] rounded-[1.25rem] flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff5100]">
                <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" fill="#ff5100"/>
                <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" fill="#ff5100"/>
                <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" stroke="white" strokeWidth="1.5"/>
                <path d="M12 9v4" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <h3 className="text-[16px] font-bold text-[#0f172a] mb-2 leading-snug">
                Decision fatigue<br/>every meal
              </h3>
              <p className="text-slate-500 leading-relaxed text-[13px] font-medium">
                Too many options, zero clarity. You end up ordering the same things again.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-100/80 rounded-3xl p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] flex gap-5 items-start h-full hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] transition-shadow">
            <div className="w-[4.5rem] h-[4.5rem] bg-gradient-to-br from-[#fff1eb] to-[#ffebd9] rounded-[1.25rem] flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff5100]">
                <path d="M3 3v18h18" strokeWidth="2.5"/>
                <path d="M7 16v-5" strokeWidth="2.5"/>
                <path d="M12 16v-8" strokeWidth="2.5"/>
                <circle cx="17" cy="8" r="4" fill="white" strokeWidth="2"/>
                <path d="M17 7v.01" stroke="#ff5100" strokeWidth="2.5"/>
                <path d="M17 10v-.01" stroke="#ff5100" strokeWidth="2.5"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <h3 className="text-[16px] font-bold text-[#0f172a] mb-2 leading-snug">
                No macro data<br/>for Indian food
              </h3>
              <p className="text-slate-500 leading-relaxed text-[13px] font-medium">
                You guess your macros because menus don’t come with the numbers you need.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-100/80 rounded-3xl p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] flex gap-5 items-start h-full hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] transition-shadow">
            <div className="w-[4.5rem] h-[4.5rem] bg-gradient-to-br from-[#fff1eb] to-[#ffebd9] rounded-[1.25rem] flex items-center justify-center shrink-0 relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#ff5100]">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
                <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
                <path d="M8 12h8"/>
                <path d="M8 16h4"/>
              </svg>
              <div className="absolute -bottom-1.5 -right-1.5 bg-[#ff5100] w-[26px] h-[26px] rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="text-[16px] font-bold text-[#0f172a] mb-2 leading-snug">
                Diet plans you<br/>never follow
              </h3>
              <p className="text-slate-500 leading-relaxed text-[13px] font-medium">
                Rigid plans don’t fit your life, taste, or cravings. So you fall off track.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
