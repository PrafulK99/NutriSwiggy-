import React from 'react';

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        {/* Logo icon placeholder */}
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
           <div className="w-4 h-4 bg-white rounded-full border-2 border-[#ff6b2c]"></div>
        </div>
        <span className="text-xl font-bold tracking-tight">
          <span className="text-slate-900">Nutri</span>
          <span className="text-[#ff6b2c]">Swiggy</span>
        </span>
      </div>

      {/* Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#how-it-works" className="hover:text-[#ff6b2c] transition-colors">How it works</a>
        <a href="#features" className="hover:text-[#ff6b2c] transition-colors">Features</a>
        <a href="#demo" className="hover:text-[#ff6b2c] transition-colors">Demo</a>
      </div>

      {/* CTA */}
      <a href="#early-access" className="hidden md:inline-flex bg-[#ff6b2c] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#e85a1e] transition-all shadow-sm hover:shadow-md">
        Get Early Access
      </a>
      </nav>
    </header>
  );
}
