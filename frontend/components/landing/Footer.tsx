import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0b1325] pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 mb-16">
          
          {/* Logo & Tagline (Left) */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left lg:pr-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                 <div className="w-4 h-4 bg-transparent rounded-full border-[2.5px] border-[#ff6b2c]"></div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Nutri<span className="text-[#ff6b2c]">Swiggy</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              AI-powered nutrition planning for real life. Eat with intent.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {/* Instagram */}
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              {/* Twitter/X */}
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-4 text-[15px]">Product</h4>
            <ul className="space-y-3">
              <li><a href="#how-it-works" className="text-slate-400 hover:text-white text-[13px] transition-colors">How it works</a></li>
              <li><a href="#features" className="text-slate-400 hover:text-white text-[13px] transition-colors">Features</a></li>
              <li><a href="#demo" className="text-slate-400 hover:text-white text-[13px] transition-colors">Demo</a></li>
            </ul>
          </div>
          
          <div className="lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-4 text-[15px]">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white text-[13px] transition-colors">About us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-[13px] transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-[13px] transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div className="lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-white font-semibold mb-4 text-[15px]">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white text-[13px] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-[13px] transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Divider (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="w-px h-full bg-slate-800 mx-auto"></div>
          </div>

          {/* Swiggy Builders Club Banner */}
          <div className="lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left mt-6 lg:mt-0 lg:-ml-4">
            <span className="text-slate-300 text-[13px] mb-2 font-medium">Built on</span>
            <div className="flex items-center gap-2">
               <svg className="w-8 h-8 text-[#fc8019]" viewBox="0 0 32 32" fill="currentColor">
                 <path d="M16 2C9.373 2 4 7.373 4 14c0 8.4 12 16 12 16s12-7.6 12-16c0-6.627-5.373-12-12-12zm0 16c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z"/>
               </svg>
               <div className="flex flex-col justify-center">
                 <span className="font-bold text-white text-[15px] leading-none tracking-widest mb-0.5">SWIGGY</span>
                 <span className="font-semibold text-slate-300 text-[10px] leading-none tracking-widest">BUILDERS CLUB</span>
               </div>
            </div>
          </div>

        </div>
        
        {/* Bottom Line */}
        <div className="pt-6 flex flex-col items-center text-center">
          <p className="text-slate-500 text-[13px]">
            © 2026 NutriSwiggy. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}
