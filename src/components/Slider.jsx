import React from "react";

const Slider = () => {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-6 md:mb-10">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Portfolio 2026</span>
        </div>

        <h2 className="text-5xl sm:text-7xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8">
          JAINAM <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">SATHWARA</span>
        </h2>

        <p className="max-w-lg mx-auto text-base md:text-xl text-slate-400 leading-relaxed mb-10 px-4">
          Crafting high-performance digital interfaces as an <span className="text-white">MCA Specialist</span>. Focused on clean code and exceptional UX.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 px-6">
          <a href="#work" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-black uppercase text-xs rounded-xl hover:bg-emerald-400 transition-all">
            View Projects
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 border border-slate-800 text-white font-black uppercase text-xs rounded-xl hover:bg-slate-800 transition-all">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Slider;