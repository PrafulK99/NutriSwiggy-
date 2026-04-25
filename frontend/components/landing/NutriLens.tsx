import React from 'react';

export default function NutriLens() {
  return (
    <section id="features" className="bg-slate-900 bg-gradient-to-br from-slate-900 to-[#0f172a] py-20 lg:py-32 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="flex flex-col items-start text-left space-y-8 max-w-xl">
            <span className="text-[#ff6b2c] font-bold text-sm tracking-widest uppercase">
              NUTRILENS
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Finally, macros<br className="hidden md:block" /> for Indian food.
            </h2>
            
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
              NutriLens uses advanced LLMs trained on thousands of Indian dishes, ingredients, and recipes to estimate macros with high accuracy — so you don't have to guess.
            </p>
            
            {/* Feature Points Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {/* Point 1 */}
              <div className="flex items-center sm:items-start sm:flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ff6b2c] flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/20">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-300 leading-tight">Real menu<br className="hidden sm:block"/> understanding</span>
              </div>
              
              {/* Point 2 */}
              <div className="flex items-center sm:items-start sm:flex-col gap-3">
                <div className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/>
                    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/>
                    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-300 leading-tight">Ingredient & portion<br className="hidden sm:block"/> intelligence</span>
              </div>

              {/* Point 3 */}
              <div className="flex items-center sm:items-start sm:flex-col gap-3">
                <div className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-300 leading-tight">Continuously<br className="hidden sm:block"/> getting better</span>
              </div>
            </div>
          </div>

          {/* Right Column - Premium Card UI */}
          <div className="relative w-full max-w-[420px] mx-auto lg:ml-auto perspective-1000">
            {/* Soft backdrop glow behind card */}
            <div className="absolute inset-0 bg-white/5 rounded-[2.5rem] blur-xl transform translate-y-4"></div>
            
            <div className="bg-white rounded-[2rem] p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] relative border border-white/10">
              
              {/* Dish Header */}
              <div className="flex items-center gap-5 mb-8">
                <div className="w-24 h-24 shrink-0 rounded-[1.25rem] overflow-hidden shadow-sm border border-slate-100">
                  {/* High quality placeholder for Butter Chicken */}
                  <img 
                    src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=400&auto=format&fit=crop" 
                    alt="Butter Chicken" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-slate-900 leading-tight mb-1">Butter Chicken</h3>
                  <p className="text-[15px] font-medium text-slate-500 mb-3">Biryani By Kilo</p>
                  <span className="inline-flex items-center gap-1.5 bg-[#ecfdf5] text-[#059669] px-2.5 py-1 rounded-full text-[11px] font-bold border border-[#a7f3d0] uppercase tracking-wide">
                    High confidence 
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5"/>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Macros Row */}
              <div className="flex justify-between gap-3 mb-6">
                {/* Calories */}
                <div className="bg-[#fff1f2] rounded-2xl p-3 flex-1 text-center border border-[#ffe4e6]">
                  <p className="font-extrabold text-xl text-slate-900 leading-none mb-1">420</p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">kcal</p>
                </div>
                {/* Protein */}
                <div className="bg-[#f0fdf4] rounded-2xl p-3 flex-1 text-center border border-[#dcfce7]">
                  <p className="font-extrabold text-xl text-slate-900 leading-none mb-1">32g</p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Protein</p>
                </div>
                {/* Fat */}
                <div className="bg-[#fefce8] rounded-2xl p-3 flex-1 text-center border border-[#fef08a]">
                  <p className="font-extrabold text-xl text-slate-900 leading-none mb-1">18g</p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fat</p>
                </div>
                {/* Carbs */}
                <div className="bg-[#eff6ff] rounded-2xl p-3 flex-1 text-center border border-[#dbeafe]">
                  <p className="font-extrabold text-xl text-slate-900 leading-none mb-1">35g</p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Carbs</p>
                </div>
              </div>

              {/* Footer Banner */}
              <div className="bg-[#f8fafc] rounded-2xl p-3.5 flex items-start gap-3 border border-slate-100">
                <div className="text-slate-400 mt-0.5 shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-slate-700">Estimated using <span className="font-bold text-slate-900">NutriLens AI</span></p>
                  <p className="text-[11px] font-medium text-slate-500 mt-0.5">Based on 350g serving • Restaurant menu data</p>
                </div>
                <div className="text-slate-300 mt-0.5 shrink-0 cursor-help">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                  </svg>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
