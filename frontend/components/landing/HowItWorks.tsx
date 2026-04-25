import React from 'react';

const steps = [
  {
    number: "1",
    title: "Set your goals",
    description: "Tell us your protein, budget, diet preference and schedule. We'll handle the rest.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2"/>
        <path d="m22 2-7.5 7.5"/>
        <path d="m15 2 7 7"/>
      </svg>
    ),
  },
  {
    number: "2",
    title: "AI builds your plan",
    description: "NutriLens estimates macros from real Swiggy menus and builds your daily plan.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Left side brain (dark blue) */}
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" stroke="#0f172a"/>
        {/* Right side brain (orange) */}
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" stroke="#ff5100"/>
        {/* Connecting lines inside brain */}
        <path d="M15 13a4.5 4.5 0 0 1-3-4" stroke="#ff5100"/>
        <path d="M12 9a4.5 4.5 0 0 1-3 4" stroke="#0f172a"/>
      </svg>
    ),
  },
  {
    number: "3",
    title: "One tap to order",
    description: "Breakfast from Instamart, lunch & dinner from Swiggy. Auto-ordered, on your time.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ff5100" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v11"/>
        <path d="M11 11.5v-2a1.5 1.5 0 1 1 3 0v8.5"/>
        <path d="M14 10.5a1.5 1.5 0 1 1 3 0v10"/>
        <path d="M17 11.5a1.5 1.5 0 1 1 3 0v4.5a6 6 0 0 1-6 6h-2c-2.54 0-4.96-1.12-6.57-3l-2.6-3.1a1.54 1.54 0 0 1 2.36-1.92l1.81 2.18"/>
        <path d="M11 2v1"/>
        <path d="M15 3l-1 1"/>
        <path d="M7 3l1 1"/>
      </svg>
    ),
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#f4f7fb] pb-20 pt-8 lg:pb-28 relative mt-[-1px]">
      {/* Decorative Wave/Curve Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[90px] lg:h-[120px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-6 max-w-5xl relative z-10 pt-16 md:pt-20">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-[32px] font-bold text-[#0f172a] tracking-tight">
            How NutriSwiggy works
          </h2>
        </div>

        {/* Steps Flow Container */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start text-center lg:text-left group relative">
                
                {/* Arrow for Desktop Flow */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-[44px] left-[60%] w-[80%] lg:w-[90%] lg:left-[60%] items-center text-slate-400/60 z-0">
                     <svg className="w-full h-[14px]" preserveAspectRatio="none" viewBox="0 0 100 14" fill="none">
                        <line x1="0" y1="7" x2="95" y2="7" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 5" strokeLinecap="round" />
                        <path d="M91 3 L97 7 L91 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                     </svg>
                  </div>
                )}

                {/* Icon Container with Number Badge */}
                <div className="relative mb-6 self-center lg:self-start lg:ml-2">
                  {/* Number Badge */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#0f172a] text-white flex items-center justify-center font-bold text-[15px] z-20 shadow-sm border-2 border-white">
                    {step.number}
                  </div>
                  
                  {/* Icon Card */}
                  <div className="w-[88px] h-[88px] bg-white rounded-[1.25rem] shadow-[0_4px_16px_-8px_rgba(0,0,0,0.1)] flex items-center justify-center relative z-10 border border-slate-100/50">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col items-center lg:items-start">
                  <h3 className="text-[17px] font-bold text-[#0f172a] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-[13.5px] max-w-[260px] lg:max-w-[240px] font-medium">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
